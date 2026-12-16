// utils/crops.js —— 作物配置表
// 每种作物：名称、 emoji 图标、购买价格（种子）、卖出价格（成品）、生长所需秒数
const CROPS = {
  carrot: {
    name: '胡萝卜',
    icon: '🥕',
    seedPrice: 10,
    sellPrice: 25,
    growSeconds: 10
  },
  wheat: {
    name: '小麦',
    icon: '🌾',
    seedPrice: 15,
    sellPrice: 35,
    growSeconds: 15
  },
  tomato: {
    name: '番茄',
    icon: '🍅',
    seedPrice: 20,
    sellPrice: 50,
    growSeconds: 20
  }
};

module.exports = { CROPS };
