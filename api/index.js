export default async function handler(req, res) {
  // 设置 CORS 头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiInfo = {
    name: 'Nintendo Switch eShop API',
    version: '1.0.0',
    description: 'RESTful API for Nintendo Switch eShop data',
    baseUrl: `https://${req.headers.host}`,
    endpoints: {
      'GET /api/games-japan': {
        description: '获取日本商店游戏列表',
        parameters: {
          limit: 'number (default: 50) - 每页游戏数量',
          offset: 'number (default: 0) - 偏移量',
          search: 'string - 搜索关键词'
        },
        example: '/api/games-japan?limit=10&search=mario'
      },
      'GET /api/games-america': {
        description: '获取美国商店游戏列表',
        parameters: {
          limit: 'number (default: 50) - 每页游戏数量',
          offset: 'number (default: 0) - 偏移量',
          search: 'string - 搜索关键词'
        },
        example: '/api/games-america?limit=10&search=zelda'
      },
      'GET /api/games-europe': {
        description: '获取欧洲商店游戏列表',
        parameters: {
          limit: 'number (default: 50) - 每页游戏数量',
          offset: 'number (default: 0) - 偏移量',
          search: 'string - 搜索关键词',
          locale: 'string (default: en) - 语言代码'
        },
        example: '/api/games-europe?limit=10&locale=en'
      },
      'GET /api/search': {
        description: '搜索美国商店游戏（高级搜索）',
        parameters: {
          q: 'string (required) - 搜索查询',
          hitsPerPage: 'number (default: 20) - 每页结果数',
          page: 'number (default: 0) - 页码'
        },
        example: '/api/search?q=mario&hitsPerPage=10'
      },
      'GET /api/prices': {
        description: '获取游戏价格信息',
        parameters: {
          country: 'string (default: US) - 国家代码 (JP, US, GB, etc.)',
          ids: 'string - 游戏ID列表，逗号分隔',
          nsuid: 'string - 单个游戏NSUID',
          nsuids: 'string - 多个游戏NSUID，逗号分隔'
        },
        example: '/api/prices?country=JP&ids=70010000000141,70010000000185'
      },
      'POST /api/parse': {
        description: '解析游戏代码和NSUID',
        body: {
          game: 'object (required) - 游戏对象',
          region: 'string (default: ASIA) - 地区 (AMERICAS, EUROPE, ASIA)',
          parseType: 'string - 解析类型 (gameCode, nsuid, all)'
        },
        example: 'POST body: {"game": {...}, "region": "ASIA", "parseType": "all"}'
      }
    },
    supportedCountries: [
      'JP (日本)', 'HK (香港)', 'TW (台湾)', 'KR (韩国)',
      'US (美国)', 'CA (加拿大)', 'MX (墨西哥)', 'BR (巴西)',
      'GB (英国)', 'DE (德国)', 'FR (法国)', 'IT (意大利)', 
      'ES (西班牙)', 'NL (荷兰)', 'AU (澳大利亚)', 'NZ (新西兰)'
    ],
    responseFormat: {
      success: true,
      total: 'number - 总数',
      limit: 'number - 每页数量',
      offset: 'number - 偏移量',
      data: 'array - 数据数组'
    },
    rateLimit: '请勿过于频繁调用 API，建议每次请求间隔至少 1 秒',
    cors: '已启用 CORS，支持跨域请求',
    github: 'https://github.com/favna/nintendo-switch-eshop'
  };

  res.status(200).json(apiInfo);
}
