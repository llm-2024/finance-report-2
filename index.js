import express from 'express';
import cors from 'cors';
import { searchFinancialReports } from './src/financialSearch.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 财报查询API端点
app.post('/api/search', async (req, res) => {
  try {
    const { companyName, reportType = 'annual' } = req.body;

    if (!companyName) {
      return res.status(400).json({
        error: '请提供公司名称'
      });
    }

    const results = await searchFinancialReports(companyName, reportType);
    res.json(results);

  } catch (error) {
    console.error('搜索财报时出错:', error);
    res.status(500).json({
      error: '搜索财报时发生错误，请稍后重试'
    });
  }
});

// 健康检查端点
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`财报查询服务已启动，端口: ${PORT}`);
  console.log(`访问地址: http://localhost:${PORT}`);
});