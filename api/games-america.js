import { getGamesAmerica } from 'nintendo-switch-eshop';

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
    
    console.log('Fetching America games...');
    const allGames = await getGamesAmerica();
    
    let games = allGames;
    
    // 搜索功能
    if (search) {
      const searchTerm = search.toLowerCase();
      games = games.filter(game => 
        game.title?.toLowerCase().includes(searchTerm) ||
        game.developers?.some(dev => dev.toLowerCase().includes(searchTerm)) ||
        game.publishers?.some(pub => pub.toLowerCase().includes(searchTerm))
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
        id: game.nsuid,
        title: game.title,
        developers: game.developers,
        publishers: game.publishers,
        price: game.msrp,
        salePrice: game.salePrice,
        lowestPrice: game.lowestPrice,
        releaseDate: game.releaseDateDisplay,
        description: game.description,
        boxart: game.boxart,
        horizontalHeaderImage: game.horizontalHeaderImage,
        platform: game.platform,
        esrbRating: game.esrbRating,
        genres: game.genres,
        franchises: game.franchises,
        featured: game.featured,
        freeToStart: game.freeToStart,
        slug: game.slug,
        url: game.url
      }))
    });
    
  } catch (error) {
    console.error('Error fetching America games:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch games',
      message: error.message 
    });
  }
}
