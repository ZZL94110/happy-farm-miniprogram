// app.js —— 小程序全局逻辑
// 全局数据：玩家金币、背包种子、田地状态
App({
  // 全局共享数据
  globalData: {
    coins: 100,        // 初始金币
    seeds: {           // 背包中各作物种子数量
      carrot: 2,
      wheat: 2,
      tomato: 1
    },
    plots: []          // 田地数组，在 farm 页面初始化
  },

  // 小程序启动时执行
  onLaunch() {
    // 尝试从本地缓存读取上次存档，实现关闭后再进入数据不丢失
    this.loadSave();
  },

  // 读取本地存档
  loadSave() {
    const save = wx.getStorageSync('farmSave');
    if (save) {
      this.globalData.coins = save.coins ?? this.globalData.coins;
      this.globalData.seeds = save.seeds ?? this.globalData.seeds;
      this.globalData.plots = save.plots ?? this.globalData.plots;
    }
  },

  // 写入本地存档
  saveSave() {
    wx.setStorageSync('farmSave', {
      coins: this.globalData.coins,
      seeds: this.globalData.seeds,
      plots: this.globalData.plots
    });
  }
});
