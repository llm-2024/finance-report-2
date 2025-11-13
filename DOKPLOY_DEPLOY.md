# Dokploy 部署指南

## 概述
本指南将帮助您使用 Dokploy 部署财报查询应用。

## 前置要求
- 已安装 Dokploy 环境
- Docker 和 Docker Compose 已安装
- Git 仓库（用于代码管理）

## 部署步骤

### 1. 准备环境变量
创建 `.env` 文件并添加必要的环境变量：

```bash
# Tavily API 密钥（必需）
TAVILY_API_KEY=your_tavily_api_key_here

# 应用配置
NODE_ENV=production
PORT=3000
```

### 2. 构建和测试
在本地构建 Docker 镜像以确保一切正常：

```bash
# 构建镜像
docker build -t finance-report-search .

# 运行容器
docker run -p 3000:3000 --env-file .env finance-report-search

# 测试健康检查端点
curl http://localhost:3000/api/health
```

### 3. Dokploy 部署

#### 方法 A: 使用 Docker Compose
```bash
# 在 Dokploy 管理界面中创建新应用
# 选择 "Docker Compose" 部署方式
# 上传 docker-compose.yml 文件
```

#### 方法 B: 使用 Git 集成
```bash
# 1. 将代码推送到 Git 仓库
git add .
git commit -m "准备 Dokploy 部署"
git push origin main

# 2. 在 Dokploy 中创建新应用
# 3. 选择 Git 仓库作为源代码
# 4. 配置环境变量和构建设置
```

#### 方法 C: 使用部署脚本
```bash
# 运行部署脚本
./deploy.sh
```

### 4. 配置域名和 SSL
在 Dokploy 管理界面中：
1. 添加自定义域名
2. 启用自动 SSL 证书（Let's Encrypt）
3. 配置反向代理规则

### 5. 监控和日志
- 查看应用日志：`docker logs <container_id>`
- 监控资源使用情况
- 设置告警规则

## 环境变量配置

### 必需变量
- `TAVILY_API_KEY`: Tavily 搜索 API 密钥
- `NODE_ENV`: 设置为 `production`
- `PORT`: 应用端口（默认 3000）

### 可选变量
- `LOG_LEVEL`: 日志级别（默认: info）
- `MAX_SEARCH_RESULTS`: 最大搜索结果数（默认: 10）
- `CACHE_TTL`: 缓存时间（默认: 3600）

## 扩展配置

### 自动扩缩容
在 `.dokploy/config.json` 中配置：
```json
{
  "scaling": {
    "minReplicas": 1,
    "maxReplicas": 5,
    "targetCPU": 70
  }
}
```

### 资源限制
```json
{
  "resources": {
    "memory": "1Gi",
    "cpu": "1"
  }
}
```

## 故障排除

### 常见问题
1. **构建失败**: 检查 Dockerfile 语法和依赖
2. **端口冲突**: 确保端口 3000 未被占用
3. **环境变量缺失**: 验证所有必需变量已设置
4. **健康检查失败**: 检查应用是否正确启动

### 调试命令
```bash
# 查看容器状态
docker ps -a

# 查看日志
docker logs <container_name>

# 进入容器调试
docker exec -it <container_name> /bin/sh

# 测试 API
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"companyName": "阿里巴巴", "reportType": "annual"}'
```

## 更新部署

### 滚动更新
```bash
# 重新构建镜像
docker build -t finance-report-search:latest .

# 重启服务
docker-compose up -d
```

### 蓝绿部署
在 Dokploy 中配置多个环境，实现零停机部署。

## 监控和告警

### 设置监控
- CPU 使用率 > 80%
- 内存使用率 > 85%
- 响应时间 > 2秒
- 错误率 > 5%

### 日志聚合
配置日志收集到集中式日志系统，便于分析和故障排查。

## 安全建议

1. **API 密钥管理**: 使用 Dokploy 的密钥管理功能
2. **网络安全**: 配置防火墙规则
3. **容器安全**: 定期更新基础镜像
4. **访问控制**: 限制管理界面访问

## 性能优化

1. **启用缓存**: 配置 Redis 缓存层
2. **CDN**: 使用 CDN 加速静态资源
3. **数据库**: 如需要，添加数据库连接池
4. **负载均衡**: 配置多个实例负载均衡

## 备份策略

- 定期备份应用配置
- 备份环境变量设置
- 监控数据备份
- 日志归档策略

## 联系支持

如遇到部署问题，请检查：
1. Dokploy 文档: https://docs.dokploy.com
2. 应用日志和错误信息
3. 系统资源使用情况
4. 网络连接状态