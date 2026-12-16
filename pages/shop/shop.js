// pages/shop/shop.js —— 种子商店逻辑
const app = getApp();
const { CROPS } = require('../../utils/crops.js');

Page({
  data: {
    coins: 0,
    goodsList: []
  },

  onShow() {
    this.refresh();
  },

  // 组装商品列表
  refresh() {
    const goodsList = Object.keys(CROPS).map((key) => ({
      key,
      name: CROPS[key].name,
      icon: CROPS[key].icon,
      seedPrice: CROPS[key].seedPrice,
      sellPrice: CROPS[key].sellPrice,
      growSeconds: CROPS[key].growSeconds
    }));

    this.setData({
      coins: app.globalData.coins,
      goodsList
    });
  },

  // 购买一颗种子
  buySeed(e) {
    const key = e.currentTarget.dataset.key;
    const crop = CROPS[key];
    const g = app.globalData;

    // 金币不足提示
    if (g.coins < crop.seedPrice) {
      wx.showToast({ title: '金币不足', icon: 'none' });
      return;
    }

    g.coins -= crop.seedPrice;
    g.seeds[key] = (g.seeds[key] || 0) + 1;

    app.saveSave();
    this.refresh();
    wx.showToast({ title: `买到${crop.name}种子`, icon: 'success' });
  }
});
