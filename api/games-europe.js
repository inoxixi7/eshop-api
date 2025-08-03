import { getGamesEurope } from 'nintendo-switch-eshop';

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
    const { limit = 50, offset = 0, search, locale = 'en' } = req.query;
    
    console.log('Fetching Europe games...');
    const allGames = await getGamesEurope({ locale });
    
    let games = allGames;
    
    // 搜索功能
    if (search) {
      const searchTerm = search.toLowerCase();
      games = games.filter(game => 
        game.title?.toLowerCase().includes(searchTerm) ||
        game.developer?.toLowerCase().includes(searchTerm) ||
        game.publisher?.toLowerCase().includes(searchTerm)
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
      locale,
      data: paginatedGames.map(game => ({
        id: game.nsuid_txt?.[0] || null,
        title: game.title,
        developer: game.developer,
        publisher: game.publisher,
        gameCategories: game.game_categories_txt,
        ageRating: game.age_rating_type,
        ageRatingValue: game.age_rating_value,
        imageUrl: game.image_url,
        productCode: game.product_code_txt?.[0],
        releaseDate: game.dates_released_dts?.[0],
        prettyDate: game.pretty_date_s,
        prettyAgeRating: game.pretty_agerating_s,
        excerpt: game.excerpt,
        url: game.url,
        playersFrom: game.players_from,
        playersTo: game.players_to,
        priceRegular: game.price_regular_f,
        priceLowest: game.price_lowest_f,
        priceHasDiscount: game.price_has_discount_b,
        priceDiscountPercentage: game.price_discount_percentage_f,
        digitalVersion: game.digital_version_b,
        physicalVersion: game.physical_version_b,
        cloudSaves: game.cloud_saves_b,
        playModeHandheld: game.play_mode_handheld_mode_b,
        playModeTabletop: game.play_mode_tabletop_mode_b,
        playModeTV: game.play_mode_tv_mode_b
      }))
    });
    
  } catch (error) {
    console.error('Error fetching Europe games:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch games',
      message: error.message 
    });
  }
}
