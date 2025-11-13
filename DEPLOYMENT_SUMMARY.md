# Dokploy 部署摘要

## 🚀 部署准备完成

### ✅ 已创建的配置文件

1. **Dockerfile** - 使用华为云国内镜像源
   - 基础镜像: `swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/node:18-alpine`
   - NPM镜像源: https://registry.npmmirror.com
   - 健康检查: 内置健康检查端点

2. **docker-compose.yml** - Docker Compose配置
   - 服务名称: finance-report-app
   - 端口映射: 3000:3000
   - 自动重启策略: unless-stopped
   - Traefik 反向代理配置

3. **.dokploy/config.json** - Dokploy配置文件
   - 应用类型: Node.js
   - 构建类型: Docker
   - 资源限制: 512Mi内存, 0.5 CPU
   - 自动扩缩容: 1-3个副本

4. **deploy.sh** - 自动化部署脚本
   - Docker镜像构建
   - 健康检查验证
   - 部署状态监控

5. **DOKPLOY_DEPLOY.md** - 详细部署指南
   - 完整的部署步骤
   - 故障排除指南
   - 性能优化建议

## 🔧 部署步骤

### 1. 环境准备
```bash
# 确保已设置环境变量
cp .env.example .env
# 编辑 .env 文件，添加 TAVILY_API_KEY
```

### 2. 构建镜像（正在进行中）
```bash
docker build -t finance-report-search:latest .
```

### 3. Dokploy部署选项

#### 选项A: Docker Compose部署
```bash
# 在Dokploy界面导入 docker-compose.yml
docker-compose up -d
```

#### 选项B: Git集成部署
```bash
# 提交代码到Git仓库
git add .
git commit -m "Dokploy部署配置"
git push origin main

# 在Dokploy中连接Git仓库
```

#### 选项C: 使用部署脚本
```bash
# 运行部署脚本
./deploy.sh
```

## 📋 部署验证

### 健康检查
```bash
# 测试健康检查端点
curl http://localhost:3000/api/health
```

### API测试
```bash
# 测试财报搜索API
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"companyName": "阿里巴巴", "reportType": "annual"}'
```

## 🔍 监控和日志

### 查看日志
```bash
# 查看容器日志
docker logs finance-report-app

# 实时查看日志
docker logs -f finance-report-app
```

### 性能监控
- CPU使用率监控
- 内存使用率监控
- 响应时间监控
- 错误率监控

## ⚠️ 注意事项

1. **API密钥**: 确保已正确设置 `TAVILY_API_KEY`
2. **端口冲突**: 确保端口3000未被其他应用占用
3. **网络连接**: 应用需要访问外部API进行搜索
4. **资源限制**: 根据实际需求调整资源配置

## 🔧 故障排除

### 常见问题
1. **构建失败**: 检查Dockerfile语法
2. **启动失败**: 查看应用日志
3. **API调用失败**: 验证API密钥和网络连接
4. **性能问题**: 调整资源配置

### 调试命令
```bash
# 进入容器调试
docker exec -it finance-report-app /bin/sh

# 检查网络连接
docker exec finance-report-app ping api.tavily.com

# 查看环境变量
docker exec finance-report-app env | grep TAVILY
```

## 📈 扩展配置

### 环境变量
- `TAVILY_API_KEY`: Tavily API密钥（必需）
- `NODE_ENV`: 运行环境（默认: production）
- `PORT`: 应用端口（默认: 3000）
- `LOG_LEVEL`: 日志级别（默认: info）

### 资源调整
在 `.dokploy/config.json` 中调整：
- 内存限制
- CPU限制
- 副本数量
- 健康检查参数

## 🎯 下一步

1. 等待Docker镜像构建完成
2. 在Dokploy中创建新应用
3. 选择部署方式（Docker Compose/Git集成）
4. 配置域名和SSL证书
5. 设置监控和告警

---

构建状态: 🔄 进行中
部署准备: ✅ 完成
配置文件: ✅ 已创建
部署指南: ✅ 已提供