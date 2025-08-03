# Nintendo Switch eShop API - Vercel 部署版

## 🚀 快速部署到 Vercel

### 1. 准备工作
```bash
# 进入项目目录
cd vercel-api

# 安装依赖
npm install

# 安装 Vercel CLI (如果还没有)
npm install -g vercel
```

### 2. 部署到 Vercel

#### 方法一：使用 Vercel CLI
```bash
# 登录 Vercel
vercel login

# 部署到生产环境
vercel --prod
```

#### 方法二：通过 GitHub 自动部署
1. 将代码推送到 GitHub 仓库
2. 在 [Vercel](https://vercel.com) 网站导入你的 GitHub 仓库
3. Vercel 会自动检测并部署

### 3. 环境配置
确保在 Vercel 项目设置中配置以下环境变量（如果需要）：
- `NODE_ENV=production`

## 📋 API 端点

部署完成后，你的 API 将在以下端点可用：

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/games-japan` | GET | 获取日本商店游戏 |
| `/api/games-america` | GET | 获取美国商店游戏 |
| `/api/games-europe` | GET | 获取欧洲商店游戏 |
| `/api/search` | GET | 搜索美国商店游戏 |
| `/api/prices` | GET | 获取游戏价格信息 |
| `/api/parse` | POST | 解析游戏代码和NSUID |
| `/api` | GET | API 文档 (JSON) |
| `/` | GET | Web 界面文档 |

## 💡 使用示例

### JavaScript/TypeScript
```javascript
// 获取日本游戏
const response = await fetch('https://your-api.vercel.app/api/games-japan?limit=10');
const data = await response.json();
console.log(data.data); // 游戏数组

// 搜索游戏
const searchResponse = await fetch('https://your-api.vercel.app/api/search?q=mario&hitsPerPage=5');
const searchData = await searchResponse.json();

// 获取价格
const priceResponse = await fetch('https://your-api.vercel.app/api/prices?country=JP&ids=70010000000141');
const priceData = await priceResponse.json();
```

### React/React Native
```jsx
import React, { useState, useEffect } from 'react';

function GamesList() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://your-api.vercel.app/api/games-japan?limit=20')
      .then(res => res.json())
      .then(data => {
        setGames(data.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>日本 Nintendo Switch 游戏</h2>
      {games.map(game => (
        <div key={game.id}>
          <h3>{game.title}</h3>
          <p>开发商: {game.maker}</p>
          <p>价格: {game.price}</p>
          <p>发布日期: {game.releaseDate}</p>
        </div>
      ))}
    </div>
  );
}
```

### Swift (iOS)
```swift
import Foundation

struct Game: Codable {
    let id: String?
    let title: String
    let maker: String
    let price: String
    let releaseDate: String
}

struct APIResponse: Codable {
    let success: Bool
    let total: Int
    let data: [Game]
}

func fetchGames() {
    guard let url = URL(string: "https://your-api.vercel.app/api/games-japan?limit=10") else { return }
    
    URLSession.shared.dataTask(with: url) { data, response, error in
        if let data = data {
            do {
                let result = try JSONDecoder().decode(APIResponse.self, from: data)
                DispatchQueue.main.async {
                    print("获取到 \\(result.total) 款游戏")
                    result.data.forEach { game in
                        print("\\(game.title) - \\(game.price)")
                    }
                }
            } catch {
                print("解析错误: \\(error)")
            }
        }
    }.resume()
}
```

### Python
```python
import requests

# 获取日本游戏
response = requests.get('https://your-api.vercel.app/api/games-japan?limit=10')
data = response.json()

if data['success']:
    print(f"获取到 {data['total']} 款游戏")
    for game in data['data']:
        print(f"{game['title']} - {game['price']}")

# 搜索游戏
search_response = requests.get('https://your-api.vercel.app/api/search?q=mario&hitsPerPage=5')
search_data = search_response.json()
```

### Flutter/Dart
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class Game {
  final String? id;
  final String title;
  final String maker;
  final String price;
  final String releaseDate;

  Game({this.id, required this.title, required this.maker, required this.price, required this.releaseDate});

  factory Game.fromJson(Map<String, dynamic> json) {
    return Game(
      id: json['id'],
      title: json['title'],
      maker: json['maker'],
      price: json['price'],
      releaseDate: json['releaseDate'],
    );
  }
}

Future<List<Game>> fetchGames() async {
  final response = await http.get(
    Uri.parse('https://your-api.vercel.app/api/games-japan?limit=10'),
  );

  if (response.statusCode == 200) {
    final data = json.decode(response.body);
    if (data['success']) {
      return (data['data'] as List)
          .map((gameJson) => Game.fromJson(gameJson))
          .toList();
    }
  }
  throw Exception('Failed to load games');
}
```

## 🔧 自定义和扩展

### 添加新的 API 端点
在 `api/` 目录下创建新的 `.js` 文件：

```javascript
// api/my-custom-endpoint.js
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // 你的自定义逻辑
    res.status(200).json({
      success: true,
      data: 'Hello World'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
}
```

### 修改 CORS 设置
如果需要限制特定域名访问，修改各个 API 文件中的 CORS 设置：

```javascript
// 只允许特定域名访问
res.setHeader('Access-Control-Allow-Origin', 'https://your-app.com');

// 允许多个域名
const allowedOrigins = ['https://your-app.com', 'https://another-app.com'];
const origin = req.headers.origin;
if (allowedOrigins.includes(origin)) {
  res.setHeader('Access-Control-Allow-Origin', origin);
}
```

## 📊 性能优化

### 1. 缓存策略
```javascript
// 在 vercel.json 中设置缓存
{
  "headers": [
    {
      "source": "/api/games-(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "s-maxage=3600, stale-while-revalidate=86400"
        }
      ]
    }
  ]
}
```

### 2. 分页优化
默认所有端点都支持分页，建议：
- 日常使用：`limit=20-50`
- 移动端：`limit=10-20`
- 搜索结果：`limit=10-30`

## ⚠️ 注意事项

1. **API 限制**：Vercel 免费版有执行时间限制（最大30秒）
2. **内存使用**：获取所有游戏可能消耗较多内存，建议使用分页
3. **速率限制**：没有内置速率限制，请合理使用
4. **错误处理**：所有端点都包含错误处理，返回标准化的错误响应

## 🚀 部署成功后

1. 访问你的 Vercel 部署 URL 查看 API 文档
2. 测试各个端点确保功能正常
3. 在你的应用中集成 API
4. 考虑设置自定义域名（可选）

## 🔗 相关链接

- [Vercel 文档](https://vercel.com/docs)
- [Nintendo Switch eShop API](https://github.com/favna/nintendo-switch-eshop)
- [Vercel CLI](https://vercel.com/cli)
