// pages/farm/farm.js —— 农场主页逻辑
const app = getApp();
const { CROPS } = require('../../utils/crops.js');

const PLOT_COUNT = 6; // 田地数量

Page({
  // 页面初始数据
  data: {
    coins: 0,        // 金币
    plots: [],       // 田地数组
    seedList: []     // 背包种子展示列表
  },

  // 定时器：每秒刷新一次生长倒计时
  timer: null,

  // 页面加载
  onLoad() {
    this.initPlots();
  },

  // 页面显示（从商店返回时刷新数据）
  onShow() {
    this.refresh();
    // 启动每秒倒计时
    this.timer = setInterval(() => this.tick(), 1000);
  },

  // 页面隐藏时清除定时器，避免后台耗电
  onHide() {
    clearInterval(this.timer);
  },

  onUnload() {
    clearInterval(this.timer);
  },

  // 初始化田地（仅首次，无存档时生成空地）
  initPlots() {
    if (!app.globalData.plots || app.globalData.plots.length === 0) {
      const plots = [];
      for (let i = 0; i < PLOT_COUNT; i++) {
        plots.push({ state: 'empty', crop: null, remain: 0 });
      }
      app.globalData.plots = plots;
    }
    this.refresh();
  },

  // 刷新页面数据并保存存档
  refresh() {
    const g = app.globalData;

    // 组装背包展示列表
    const seedList = Object.keys(g.seeds).map((key) => ({
      key,
      name: CROPS[key].name,
      icon: CROPS[key].icon,
      count: g.seeds[key]
    }));

    this.setData({
      coins: g.coins,
      plots: g.plots,
      seedList
    });

    app.saveSave();
  },

  // 每秒 tick：推进生长中作物的倒计时
  tick() {
    const plots = this.data.plots;
    let changed = false;

    plots.forEach((plot) => {
      if (plot.state === 'growing') {
        plot.remain -= 1;
        if (plot.remain <= 0) {
          plot.state = 'ready'; // 成熟
          plot.remain = 0;
        }
        changed = true;
      }
    });

    if (changed) {
      app.globalData.plots = plots;
      this.setData({ plots });
      app.saveSave();
    }
  },

  // 点击某块田地：按当前状态执行对应操作
  onTapPlot(e) {
    const index = e.currentTarget.dataset.index;
    const plot = this.data.plots[index];

    if (plot.state === 'empty') {
      this.plant(index);          // 空地 -> 种植
    } else if (plot.state === 'dry') {
      this.water(index);          // 缺水 -> 浇水
    } else if (plot.state === 'ready') {
      this.harvest(index);        // 成熟 -> 收获
    } else if (plot.state === 'growing') {
      wx.showToast({ title: '生长中，耐心等待~', icon: 'none' });
    }
  },

  // 种植：选择背包中数量大于 0 的第一种种子
  plant(index) {
    const g = app.globalData;
    const seedKey = Object.keys(g.seeds).find((k) => g.seeds[k] > 0);

    if (!seedKey) {
      wx.showToast({ title: '没有种子，去商店购买', icon: 'none' });
      return;
    }

    g.seeds[seedKey] -= 1; // 消耗一颗种子
    g.plots[index] = {
      state: 'dry',       // 种下后处于缺水状态
      crop: seedKey,
      remain: CROPS[seedKey].growSeconds
    };

    this.refresh();
    wx.showToast({ title: `种下了${CROPS[seedKey].name}`, icon: 'success' });
  },

  // 浇水：浇水后作物开始倒计时生长
  water(index) {
    const plot = this.data.plots[index];
    plot.state = 'growing';
    app.globalData.plots[index] = plot;
    this.refresh();
    wx.showToast({ title: '浇水完成 💧', icon: 'success' });
  },

  // 收获：成熟作物入库（本demo直接折算为金币）
  harvest(index) {
    const plot = this.data.plots[index];
    const crop = CROPS[plot.crop];
    const g = app.globalData;

    g.coins += crop.sellPrice; // 卖出成品获得金币
    g.plots[index] = { state: 'empty', crop: null, remain: 0 };

    this.refresh();
    wx.showToast({ title: `收获${crop.name} +${crop.sellPrice}金币`, icon: 'success' });
  },

  // 供 wxml 根据作物 key 取图标
  cropIcon(key) {
    return CROPS[key] ? CROPS[key].icon : '🌱';
  }
});
