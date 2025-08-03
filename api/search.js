import { getQueriedGamesAmerica } from 'nintendo-switch-eshop';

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
    const { q, query, hitsPerPage = 20, page = 0 } = req.query;
    
    const searchQuery = q || query;
    if (!searchQuery) {
      return res.status(400).json({
        success: false,
        error: 'Missing search query. Use ?q=your_search_term or ?query=your_search_term'
      });
    }
    
    console.log(`Searching America games for: "${searchQuery}"`);
    const results = await getQueriedGamesAmerica(searchQuery, {
      hitsPerPage: parseInt(hitsPerPage),
      page: parseInt(page)
    });
    
    res.status(200).json({
      success: true,
      query: searchQuery,
      total: results.length,
      page: parseInt(page),
      hitsPerPage: parseInt(hitsPerPage),
      data: results.map(game => ({
        id: game.nsuid,
        objectID: game.objectID,
        title: game.title,
        slug: game.slug,
        url: game.url,
        description: game.description,
        developers: game.developers,
        publishers: game.publishers,
        msrp: game.msrp,
        salePrice: game.salePrice,
        lowestPrice: game.lowestPrice,
        platform: game.platform,
        platformCode: game.platformCode,
        releaseDateDisplay: game.releaseDateDisplay,
        esrbRating: game.esrbRating,
        esrbDescriptors: game.esrbDescriptors,
        genres: game.genres,
        franchises: game.franchises,
        generalFilters: game.generalFilters,
        howToShop: game.howToShop,
        playerFilters: game.playerFilters,
        numOfPlayers: game.numOfPlayers,
        boxart: game.boxart,
        horizontalHeaderImage: game.horizontalHeaderImage,
        headerImage: game.headerImage,
        galleryImages: game.galleryImages,
        videoUrl: game.videoUrl,
        featured: game.featured,
        freeToStart: game.freeToStart,
        demo: game.demo,
        dlc: game.dlc,
        digitalDownload: game.digitalDownload,
        physicalDownload: game.physicalDownload,
        lastModified: game.lastModified
      }))
    });
    
  } catch (error) {
    console.error('Error searching America games:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to search games',
      message: error.message 
    });
  }
}
