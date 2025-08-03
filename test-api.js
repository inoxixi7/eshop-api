import { getGamesJapan, getPrices } from 'nintendo-switch-eshop';

async function testLocalAPI() {
  console.log('🧪 测试本地 Nintendo Switch eShop API 功能\n');
  
  try {
    console.log('1. 测试获取日本游戏...');
    const games = await getGamesJapan();
    console.log(`✅ 成功获取 ${games.length} 款游戏`);
    
    if (games.length > 0) {
      const sampleGame = games[0];
      console.log(`📋 示例游戏: ${sampleGame.TitleName}`);
      console.log(`💰 价格: ${sampleGame.Price}`);
      console.log(`🏢 开发商: ${sampleGame.MakerName}`);
    }
    
    console.log('\n2. 测试价格查询...');
    const sampleNsuid = '70010000000141'; // 1-2-Switch
    const prices = await getPrices('US', [sampleNsuid]);
    
    if (prices.prices && prices.prices.length > 0) {
      const price = prices.prices[0];
      console.log(`✅ 成功获取价格信息`);
      console.log(`💵 美国价格: $${price.regular_price?.amount} ${price.regular_price?.currency}`);
      console.log(`📊 销售状态: ${price.sales_status}`);
    } else {
      console.log('⚠️ 未找到价格信息');
    }
    
    console.log('\n✨ 本地 API 测试完成！');
    console.log('🚀 现在可以部署到 Vercel 了');
    
  } catch (error) {
    console.error('❌ 测试失败:', error.message);
  }
}

// 模拟 Vercel API 响应格式
function formatGameForAPI(game) {
  return {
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
  };
}

async function showAPIResponseExample() {
  console.log('\n📝 API 响应格式示例:');
  
  try {
    const games = await getGamesJapan();
    const apiResponse = {
      success: true,
      total: games.length,
      limit: 5,
      offset: 0,
      data: games.slice(0, 5).map(formatGameForAPI)
    };
    
    console.log(JSON.stringify(apiResponse, null, 2));
    
  } catch (error) {
    console.error('生成示例失败:', error.message);
  }
}

testLocalAPI().then(() => {
  return showAPIResponseExample();
});
