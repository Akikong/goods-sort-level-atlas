'use strict';
window.ATLAS_PRODUCTS = {
  goodssort: {
    id: 'goodssort', name: 'Goods Sort', sourceName: 'Goods Sort', version: '4.17.0', target: 200,
    levels: window.LEVELS, meta: window.COLLECTION_META, dataFile: 'collection.json',
    countNote: '50关分享版 + 150关后台实采',
    note: '001–050来自同事分享版，051–200来自MuMu后台实采并逐关核对编号。教学后及自动消除状态保留说明；前十关结构和历史截图仍可查看。新关卡使用真实主图参考，不补画未知结构。',
    checklist: 'assets/imported-050/source-checklist.csv'
  },
  goodsorder: {
    id: 'goodsorder', name: 'GoodsOrder', sourceName: 'Item Escape', version: '2.7.0', target: 200,
    levels: window.GOODSORDER_LEVELS, meta: window.GOODSORDER_META,
    dataFile: 'products/goodsorder/collection.json', countNote: '200关后台实采 · 逐关核对编号',
    note: 'GoodsOrder 对应模拟器里的 Item Escape，版本2.7.0。001–200来自MuMu后台实采，关闭遮挡提示后截图并逐关核对编号。第001关为强制教学后3/9状态，另附操作前教学图；其余关卡未点击商品或使用道具。动态货架仅记录可见画面，不推测隐藏内容。',
    empty: 'GoodsOrder 关卡图待采集',
    emptyDetail: '该产品数据尚未载入，请刷新页面。不会以其他产品的图片或占位图代替。'
  }
};
