# 公司财报查询系统

一个基于网络搜索和MCP技术的公司财报数据查询工具，支持实时搜索、数据提取和来源标注。

## 功能特点

- 🔍 **智能搜索**: 使用Tavily MCP进行网络搜索，获取最新的财报信息
- 📊 **数据提取**: 自动提取营收、利润、总资产等关键财务数据
- 🏷️ **来源标注**: 详细的来源可信度评估和相关性评分
- 🌐 **多语言支持**: 支持中英文财报查询
- 📱 **响应式设计**: 适配桌面端和移动端

## 技术架构

- **后端**: Node.js + Express
- **前端**: 原生JavaScript + CSS3
- **搜索**: Tavily MCP网络搜索
- **数据提取**: 正则表达式 + 智能解析

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

确保已设置Tavily API密钥：

```bash
export TAVILY_API_KEY="your_api_key_here"
```

### 3. 启动服务

```bash
npm start
```

或开发模式：

```bash
npm run dev
```

### 4. 访问应用

打开浏览器访问：http://localhost:3000

## API接口

### 搜索财报

**POST** `/api/search`

请求体：
```json
{
  "companyName": "阿里巴巴",
  "reportType": "annual"
}
```

响应示例：
```json
{
  "success": true,
  "company": "阿里巴巴",
  "reportType": "annual",
  "searchTime": "2024-01-01T12:00:00.000Z",
  "totalResults": 5,
  "summary": "找到 5 个关于阿里巴巴的年度财报信息来源。",
  "financialHighlights": [
    {
      "source": "阿里巴巴年度报告",
      "sourceUrl": "https://example.com",
      "data": {
        "revenue": "8,530.62亿元",
        "profit": "655.73亿元"
      }
    }
  ],
  "sources": [
    {
      "id": 1,
      "title": "阿里巴巴集团2023财年年度报告",
      "url": "https://example.com",
      "domain": "alibabagroup.com",
      "snippet": "阿里巴巴集团公布2023财年业绩...",
      "credibility": {
        "score": 9,
        "level": "官方权威",
        "reasons": ["公司官方来源", "内容详实"]
      },
      "publishDate": "2023年5月18日",
      "relevanceScore": 10
    }
  ]
}
```

### 健康检查

**GET** `/api/health`

响应：
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 使用方法

1. **输入公司名称**: 在搜索框中输入要查询的公司名称（支持中文和英文）
2. **选择报告类型**: 选择年度报告、季度报告或半年度报告
3. **点击查询**: 系统将自动搜索相关的财报信息
4. **查看结果**:
   - 财务数据亮点：显示提取的关键财务指标
   - 信息来源：列出所有相关来源，包含可信度评级
   - 来源链接：点击可访问原始财报文件

## 数据来源评估

系统会自动评估信息来源的可信度：

- **官方权威** (9-10分): 交易所官网、公司官网、SEC等
- **专业财经媒体** (7-8分): 东方财富、新浪财经、彭博社等
- **一般来源** (5-6分): 新闻媒体、行业网站等
- **低可信度** (<5分): 论坛、博客等

## 支持的财务数据类型

- 营业收入
- 净利润
- 总资产
- 其他财务指标（通过正则表达式自动识别）

## 注意事项

1. **网络依赖**: 需要稳定的网络连接进行实时搜索
2. **API限制**: 受Tavily API调用次数限制
3. **数据准确性**: 财务数据提取基于文本匹配，建议核实原始财报
4. **搜索延迟**: 网络搜索可能需要几秒钟时间

## 项目结构

```
finance-report-search/
├── public/
│   ├── index.html          # 前端页面
│   └── app.js             # 前端脚本
├── src/
│   └── financialSearch.js  # 财报搜索核心模块
├── index.js               # Express服务器
├── package.json           # 项目配置
└── README.md             # 项目文档
```

## 开发和扩展

### 添加新的财务数据类型

在 `src/financialSearch.js` 的 `extractFinancialData` 函数中添加新的正则表达式模式。

### 自定义来源评估

修改 `evaluateSourceCredibility` 函数中的域名列表和评分规则。

### 扩展搜索功能

在 `buildSearchQuery` 函数中添加更多的搜索关键词和过滤条件。

## 许可证

MIT License