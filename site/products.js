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
    dataFile: 'products/goodsorder/collection.json', countNote: '目标200关 · 等待采集',
    note: 'GoodsOrder 对应模拟器里的 Item Escape。已确认版本2.7.0；当前缺少可用的跳关入口，尚未建立001–200正式图库。',
    empty: 'GoodsOrder 关卡图待采集',
    emptyDetail: '目标为001–200关。取得 Item Escape 的跳关入口后，将逐关实采并加入这里。当前没有用其他产品的图片或占位图代替。'
  }
};
