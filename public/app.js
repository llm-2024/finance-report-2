/**
 * 财报查询应用前端脚本
 */

class FinancialReportApp {
    constructor() {
        this.searchForm = document.getElementById('searchForm');
        this.searchButton = document.getElementById('searchButton');
        this.resultsContainer = document.getElementById('resultsContainer');

        this.init();
    }

    init() {
        this.searchForm.addEventListener('submit', this.handleSearch.bind(this));

        // 添加输入示例
        this.addInputExamples();
    }

    addInputExamples() {
        const companyInput = document.getElementById('companyName');
        const examples = ['阿里巴巴', '腾讯控股', '苹果公司', '贵州茅台', '比亚迪'];

        companyInput.addEventListener('focus', () => {
            if (!companyInput.value) {
                companyInput.placeholder = `例如：${examples[Math.floor(Math.random() * examples.length)]}`;
            }
        });
    }

    async handleSearch(event) {
        event.preventDefault();

        const formData = new FormData(this.searchForm);
        const companyName = formData.get('companyName').trim();
        const reportType = formData.get('reportType');

        if (!companyName) {
            this.showError('请输入公司名称');
            return;
        }

        this.setLoading(true);
        this.showLoadingState();

        try {
            const response = await fetch('/api/search', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    companyName,
                    reportType
                })
            });

            const result = await response.json();

            if (response.ok) {
                this.displayResults(result);
            } else {
                this.showError(result.error || '搜索失败，请稍后重试');
            }
        } catch (error) {
            console.error('搜索错误:', error);
            this.showError('网络错误，请检查网络连接后重试');
        } finally {
            this.setLoading(false);
        }
    }

    setLoading(isLoading) {
        this.searchButton.disabled = isLoading;
        this.searchButton.textContent = isLoading ? '搜索中...' : '查询财报';
    }

    showLoadingState() {
        this.resultsContainer.innerHTML = `
            <div class="loading">
                <div class="loading-spinner"></div>
                <p>正在搜索财报信息，请稍候...</p>
            </div>
        `;
    }

    showError(message) {
        this.resultsContainer.innerHTML = `
            <div class="results">
                <div class="error-message">
                    <strong>错误：</strong> ${message}
                </div>
            </div>
        `;
    }

    displayResults(result) {
        if (!result.success) {
            this.showError(result.message);
            return;
        }

        const reportTypeText = {
            'annual': '年度',
            'quarterly': '季度',
            'semi-annual': '半年度'
        }[result.reportType] || '';

        let html = `
            <div class="results">
                <div class="result-header">
                    <h2>${result.company} - ${reportTypeText}财报查询结果</h2>
                    <div class="result-summary">
                        ${result.summary || `找到 ${result.totalResults} 个相关信息来源`}
                        <br>
                        <small>搜索时间：${new Date(result.searchTime).toLocaleString('zh-CN')}</small>
                    </div>
                </div>
        `;

        // 显示财务亮点
        if (result.financialHighlights && result.financialHighlights.length > 0) {
            html += this.renderFinancialHighlights(result.financialHighlights);
        }

        // 显示信息来源
        if (result.sources && result.sources.length > 0) {
            html += this.renderSources(result.sources);
        } else {
            html += this.renderEmptyState();
        }

        html += '</div>';
        this.resultsContainer.innerHTML = html;
    }

    renderFinancialHighlights(highlights) {
        let html = `
            <div style="margin-bottom: 30px;">
                <h3 style="color: #333; margin-bottom: 20px; font-size: 1.3rem;">
                    💰 财务数据亮点
                </h3>
        `;

        highlights.forEach((highlight, index) => {
            html += `
                <div class="source-card" style="background: linear-gradient(135deg, #f8f9ff 0%, #fff 100%);">
                    <div class="source-header">
                        <div>
                            <div class="source-title" style="color: #667eea;">
                                财务数据 ${index + 1}
                            </div>
                            <a href="${highlight.sourceUrl}" target="_blank" class="source-url">
                                来源：${highlight.source}
                            </a>
                        </div>
                    </div>
                    <div class="financial-data">
                        ${this.renderFinancialData(highlight.data)}
                    </div>
                </div>
            `;
        });

        html += '</div>';
        return html;
    }

    renderFinancialData(data) {
        const dataMap = {
            'revenue': '营业收入',
            'profit': '净利润',
            'totalAssets': '总资产'
        };

        let html = '';
        Object.entries(data).forEach(([key, value]) => {
            const label = dataMap[key] || key;
            html += `
                <div class="financial-item">
                    <span class="financial-label">${label}：</span>
                    <span class="financial-value">${value}</span>
                </div>
            `;
        });

        return html || '<p style="color: #666; margin: 0;">暂无具体财务数据</p>';
    }

    renderSources(sources) {
        let html = `
            <div>
                <h3 style="color: #333; margin-bottom: 20px; font-size: 1.3rem;">
                    📊 信息来源 (${sources.length}个)
                </h3>
        `;

        sources.forEach((source, index) => {
            const credibilityClass = this.getCredibilityClass(source.credibility.score);
            const credibilityLevel = source.credibility.level;

            html += `
                <div class="source-card">
                    <div class="source-header">
                        <div style="flex: 1;">
                            <div class="source-title">
                                ${index + 1}. ${this.truncateText(source.title, 60)}
                            </div>
                            <a href="${source.url}" target="_blank" class="source-url">
                                ${source.domain}
                            </a>
                        </div>
                        <div class="source-credibility">
                            <span class="credibility-badge ${credibilityClass}">
                                ${credibilityLevel}
                            </span>
                            <small style="color: #666;">
                                可信度: ${source.credibility.score}/10
                            </small>
                        </div>
                    </div>

                    <div class="source-meta">
                        <span>📅 ${source.publishDate || '日期未知'}</span>
                        <span>🎯 相关性: ${source.relevanceScore}/10</span>
                    </div>

                    <div class="source-snippet">
                        ${source.snippet}
                    </div>

                    ${source.credibility.reasons && source.credibility.reasons.length > 0 ? `
                        <div style="margin-top: 10px;">
                            <small style="color: #28a745;">
                                ✓ ${source.credibility.reasons.join(' ✓ ')}
                            </small>
                        </div>
                    ` : ''}
                </div>
            `;
        });

        html += '</div>';
        return html;
    }

    renderEmptyState() {
        return `
            <div class="empty-state">
                <h3>未找到相关信息</h3>
                <p>请尝试使用更精确的公司名称或选择不同的报告类型</p>
                <p style="margin-top: 15px; color: #999;">
                    建议使用公司全称或股票代码进行搜索
                </p>
            </div>
        `;
    }

    getCredibilityClass(score) {
        if (score >= 8) return 'credibility-high';
        if (score >= 6) return 'credibility-medium';
        return 'credibility-low';
    }

    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new FinancialReportApp();
});