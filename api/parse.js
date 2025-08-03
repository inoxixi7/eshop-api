import { parseGameCode, parseNSUID, Region } from 'nintendo-switch-eshop';

export default async function handler(req, res) {
  // 设置 CORS 头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { game, region = 'ASIA', parseType } = req.body;
    
    if (!game) {
      return res.status(400).json({
        success: false,
        error: 'Missing game object in request body'
      });
    }
    
    const regionMap = {
      'AMERICAS': Region.AMERICAS,
      'EUROPE': Region.EUROPE,
      'ASIA': Region.ASIA
    };
    
    const selectedRegion = regionMap[region.toUpperCase()];
    if (!selectedRegion) {
      return res.status(400).json({
        success: false,
        error: `Invalid region. Supported: ${Object.keys(regionMap).join(', ')}`
      });
    }
    
    const result = {};
    
    // 解析游戏代码
    if (!parseType || parseType === 'gameCode' || parseType === 'all') {
      try {
        const gameCode = parseGameCode(game, selectedRegion);
        result.gameCode = gameCode;
      } catch (error) {
        result.gameCodeError = error.message;
      }
    }
    
    // 解析 NSUID
    if (!parseType || parseType === 'nsuid' || parseType === 'all') {
      try {
        const nsuid = parseNSUID(game, selectedRegion);
        result.nsuid = nsuid;
      } catch (error) {
        result.nsuidError = error.message;
      }
    }
    
    res.status(200).json({
      success: true,
      region: region.toUpperCase(),
      parseType: parseType || 'all',
      data: result
    });
    
  } catch (error) {
    console.error('Error parsing game info:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to parse game info',
      message: error.message 
    });
  }
}
