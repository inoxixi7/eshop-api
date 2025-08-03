#!/bin/bash

echo "🚀 Nintendo Switch eShop API - Vercel 部署脚本"
echo "=============================================="

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 请在 vercel-api 目录下运行此脚本"
    exit 1
fi

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 需要安装 Node.js"
    echo "请访问 https://nodejs.org 下载安装"
    exit 1
fi

# 检查 npm
if ! command -v npm &> /dev/null; then
    echo "❌ 错误: 需要安装 npm"
    exit 1
fi

echo "📦 安装依赖..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ 依赖安装失败"
    exit 1
fi

echo "✅ 依赖安装完成"

# 检查 Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "🔧 安装 Vercel CLI..."
    npm install -g vercel
    
    if [ $? -ne 0 ]; then
        echo "❌ Vercel CLI 安装失败"
        echo "请手动安装: npm install -g vercel"
        exit 1
    fi
fi

echo "🔑 登录 Vercel..."
vercel login

echo "🚀 部署到 Vercel..."
vercel --prod

echo ""
echo "✨ 部署完成！"
echo ""
echo "📋 接下来的步骤:"
echo "1. 复制 Vercel 提供的 URL"
echo "2. 访问该 URL 查看 API 文档"
echo "3. 在你的应用中使用该 URL 作为 API 基础地址"
echo ""
echo "📖 API 端点:"
echo "• GET  /api/games-japan    - 获取日本游戏"
echo "• GET  /api/games-america  - 获取美国游戏"
echo "• GET  /api/games-europe   - 获取欧洲游戏"
echo "• GET  /api/search         - 搜索游戏"
echo "• GET  /api/prices         - 获取价格信息"
echo "• POST /api/parse          - 解析游戏信息"
echo ""
echo "🎉 享受你的 Nintendo Switch eShop API!"
