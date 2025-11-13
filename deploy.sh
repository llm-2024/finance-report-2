#!/bin/bash

# Dokploy 部署脚本
echo "开始部署财报查询应用到 Dokploy..."

# 检查必要的文件
if [ ! -f "Dockerfile" ]; then
    echo "错误: Dockerfile 不存在"
    exit 1
fi

if [ ! -f "docker-compose.yml" ]; then
    echo "错误: docker-compose.yml 不存在"
    exit 1
fi

# 构建 Docker 镜像
echo "构建 Docker 镜像..."
docker build -t finance-report-search:latest .

# 检查构建结果
if [ $? -ne 0 ]; then
    echo "错误: Docker 镜像构建失败"
    exit 1
fi

echo "Docker 镜像构建成功"

# 显示部署信息
echo "部署信息:"
echo "- 应用名称: 财报查询系统"
echo "- 端口: 3000"
echo "- 健康检查: /api/health"
echo "- 环境: production"

echo "部署完成！请确保您的 Dokploy 环境已正确配置。"
echo "在 Dokploy 控制台中导入此项目即可开始部署。"