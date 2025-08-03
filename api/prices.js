import { getPrices } from 'nintendo-switch-eshop';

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

  try {
    const { country = 'US', ids, nsuid, nsuids } = req.query;
    
    // 获取游戏 ID 列表
    let gameIds = [];
    if (ids) {
      gameIds = Array.isArray(ids) ? ids : ids.split(',');
    } else if (nsuid) {
      gameIds = [nsuid];
    } else if (nsuids) {
      gameIds = Array.isArray(nsuids) ? nsuids : nsuids.split(',');
    }
    
    if (gameIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Missing game IDs. Use ?ids=id1,id2 or ?nsuid=single_id or ?nsuids=id1,id2'
      });
    }
    
    // 验证国家代码
    const validCountries = [
      'JP', 'HK', 'TW', 'KR', // 亚洲
      'US', 'CA', 'MX', 'BR', // 美洲
      'GB', 'DE', 'FR', 'IT', 'ES', 'NL', 'CH', 'AT', 'BE', 'PT', // 欧洲
      'AU', 'NZ', 'ZA' // 其他
    ];
    
    if (!validCountries.includes(country.toUpperCase())) {
      return res.status(400).json({
        success: false,
        error: `Invalid country code. Supported: ${validCountries.join(', ')}`
      });
    }
    
    console.log(`Fetching prices for ${gameIds.length} games in ${country}`);
    const priceData = await getPrices(country.toUpperCase(), gameIds);
    
    res.status(200).json({
      success: true,
      country: country.toUpperCase(),
      requestedIds: gameIds,
      requestedCount: gameIds.length,
      foundCount: priceData.prices?.length || 0,
      personalized: priceData.personalized,
      data: priceData.prices?.map(price => ({
        titleId: price.title_id,
        nsuid: price.title_id?.toString(),
        salesStatus: price.sales_status,
        regularPrice: price.regular_price ? {
          amount: price.regular_price.amount,
          currency: price.regular_price.currency,
          rawValue: price.regular_price.raw_value
        } : null,
        discountPrice: price.discount_price ? {
          amount: price.discount_price.amount,
          currency: price.discount_price.currency,
          rawValue: price.discount_price.raw_value,
          startDatetime: price.discount_price.start_datetime,
          endDatetime: price.discount_price.end_datetime
        } : null,
        goldPoint: price.gold_point ? {
          points: price.gold_point.points,
          isBoostMultiplied: price.gold_point.is_boost_multiplied
        } : null
      })) || [],
      errors: priceData.error?.length > 0 ? priceData.error : null
    });
    
  } catch (error) {
    console.error('Error fetching prices:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch prices',
      message: error.message 
    });
  }
}
