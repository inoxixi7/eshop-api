import { getGamesJapan } from 'nintendo-switch-eshop';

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
    const { limit = 50, offset = 0, search } = req.query;
    
    console.log('Fetching Japan games...');
    const allGames = await getGamesJapan();
    
    let games = allGames;
    
    // 搜索功能
    if (search) {
      const searchTerm = search.toLowerCase();
      games = games.filter(game => 
        game.TitleName?.toLowerCase().includes(searchTerm) ||
        game.MakerName?.toLowerCase().includes(searchTerm)
      );
    }
    
    // 分页
    const startIndex = parseInt(offset);
    const endIndex = startIndex + parseInt(limit);
    const paginatedGames = games.slice(startIndex, endIndex);
    
    res.status(200).json({
      success: true,
      total: games.length,
      totalAll: allGames.length,
      limit: parseInt(limit),
      offset: parseInt(offset),
      data: paginatedGames.map(game => ({
        id: game.LinkURL?.match(/\d{14}/)?.[0] || null,
        title: game.TitleName,
        titleJapanese: game.TitleNameRuby,
        maker: game.MakerName,
        price: game.Price,
        releaseDate: game.SalesDate,
        gameCode: game.InitialCode,
        screenshot: game.ScreenshotImgURL,
        linkUrl: game.LinkURL,
        platformId: game.PlatformID,
        softType: game.SoftType
      }))
    });
    
  } catch (error) {
    console.error('Error fetching Japan games:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch games',
      message: error.message 
    });
  }
}
