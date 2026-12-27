const films = [
  {
    "id": "fish",
    "group": "short",
    "title": "弹簧小鱼",
    "tag": "玩具追逐",
    "sec": 120,
    "vertical": true
  },
  {
    "id": "beijing",
    "group": "short",
    "title": "鱼灯，别跑！",
    "tag": "夜游北京",
    "sec": 48,
    "vertical": false
  },
  {
    "id": "starwhale",
    "group": "short",
    "title": "把星星还给鲸鱼",
    "tag": "Koko 的梦",
    "sec": 30,
    "vertical": true
  },
  {
    "id": "whale",
    "group": "short",
    "title": "鲸鱼不许动",
    "tag": "双猫玩闹",
    "sec": 24,
    "vertical": true
  },
  {
    "id": "fireworks",
    "group": "short",
    "title": "尾巴花火大会",
    "tag": "Koko 的梦",
    "sec": 30,
    "vertical": true
  },
  {
    "id": "sushi",
    "group": "short",
    "title": "旋转寿司的最后一贯",
    "tag": "双猫日常 01",
    "sec": 16,
    "vertical": true
  },
  {
    "id": "umbrella",
    "group": "short",
    "title": "云上修伞铺",
    "tag": "双猫日常 02",
    "sec": 15,
    "vertical": true
  },
  {
    "id": "submarine",
    "group": "short",
    "title": "潜水艇的失重午餐",
    "tag": "双猫日常 03",
    "sec": 15,
    "vertical": true
  },
  {
    "id": "inn",
    "group": "short",
    "title": "温泉旅馆的雪脚印",
    "tag": "双猫日常 04",
    "sec": 16,
    "vertical": true
  },
  {
    "id": "bookmark",
    "group": "short",
    "title": "旧书店的逃跑书签",
    "tag": "双猫日常 05",
    "sec": 16,
    "vertical": true
  },
  {
    "id": "midnight",
    "group": "short",
    "title": "午夜的红毛线球",
    "tag": "双猫日常 10",
    "sec": 14,
    "vertical": true
  },
  {
    "id": "space",
    "group": "short",
    "title": "太空捉星星",
    "tag": "双猫日常 11",
    "sec": 16,
    "vertical": true
  },
  {
    "id": "rainfrog",
    "group": "short",
    "title": "雨天和小青蛙",
    "tag": "双猫日常 12",
    "sec": 16,
    "vertical": true
  },
  {
    "id": "lantern",
    "group": "short",
    "title": "妖怪绘卷夜行街",
    "tag": "双猫日常 13",
    "sec": 16,
    "vertical": true
  },
  {
    "id": "relay",
    "group": "short",
    "title": "雪地接力",
    "tag": "双猫日常 14",
    "sec": 15,
    "vertical": true
  },
  {
    "id": "petal",
    "group": "short",
    "title": "樱花落在鼻尖",
    "tag": "双猫日常 15",
    "sec": 14,
    "vertical": true
  },
  {
    "id": "mini1",
    "group": "short",
    "title": "红铃铛",
    "tag": "口袋剧场 01",
    "sec": 16,
    "vertical": false
  },
  {
    "id": "mini2",
    "group": "short",
    "title": "蝴蝶落在 Koko 鼻尖",
    "tag": "口袋剧场 02",
    "sec": 16,
    "vertical": false
  },
  {
    "id": "mini3",
    "group": "short",
    "title": "车窗外的烟花",
    "tag": "口袋剧场 03",
    "sec": 16,
    "vertical": false
  },
  {
    "id": "duet",
    "group": "music",
    "title": "我们家的两颗星",
    "tag": "双猫合唱版",
    "sec": 240,
    "vertical": false
  },
  {
    "id": "stars",
    "group": "music",
    "title": "我们家的两颗星",
    "tag": "舞台版",
    "sec": 240,
    "vertical": false
  },
  {
    "id": "lyrics",
    "group": "music",
    "title": "雨点喵喵",
    "tag": "雨天等门版",
    "sec": 92,
    "vertical": false
  },
  {
    "id": "festival",
    "group": "music",
    "title": "雨点喵喵",
    "tag": "海湾祭典版",
    "sec": 92,
    "vertical": false
  },
  {
    "id": "singalong",
    "group": "music",
    "title": "雨点喵喵",
    "tag": "跟唱版",
    "sec": 92,
    "vertical": false
  },
  {
    "id": "raindrop",
    "group": "music",
    "title": "雨点喵喵",
    "tag": "原声版",
    "sec": 92,
    "vertical": false
  },
  {
    "id": "nap",
    "group": "winter",
    "title": "能不能多睡一会儿？",
    "tag": "圣诞礼物",
    "sec": 87,
    "vertical": false
  },
  {
    "id": "apple",
    "group": "winter",
    "title": "最后一颗平安果",
    "tag": "平安夜",
    "sec": 36,
    "vertical": false
  },
  {
    "id": "santa",
    "group": "winter",
    "title": "谁给送礼的送礼？",
    "tag": "圣诞巡游",
    "sec": 120,
    "vertical": false
  },
  {
    "id": "christmas",
    "group": "winter",
    "title": "追着星光过圣诞",
    "tag": "圣诞的来历",
    "sec": 160,
    "vertical": false
  },
  {
    "id": "winter",
    "group": "winter",
    "title": "最大的那只，留给你",
    "tag": "冬至小剧场",
    "sec": 22,
    "vertical": true
  },
  {
    "id": "solstice",
    "group": "winter",
    "title": "一寸冬阳",
    "tag": "冬至的来历",
    "sec": 96,
    "vertical": true
  },
  {
    "id": "spotlight",
    "group": "ai",
    "title": "换一下，谁追谁？",
    "tag": "注意力 Attention",
    "sec": 36,
    "vertical": true
  },
  {
    "id": "systems",
    "group": "ai",
    "title": "星鱼怎么送过去？",
    "tag": "系统 0、1、2",
    "sec": 72,
    "vertical": false
  },
  {
    "id": "train",
    "group": "ai",
    "title": "有票才叫醒我",
    "tag": "主动型 Agent",
    "sec": 270,
    "vertical": false
  },
  {
    "id": "home",
    "group": "ai",
    "title": "哪盏是家",
    "tag": "记忆与线索",
    "sec": 48,
    "vertical": true
  },
  {
    "id": "fifth",
    "group": "ai",
    "title": "第五盏灯",
    "tag": "Agent Harness",
    "sec": 68,
    "vertical": false
  },
  {
    "id": "bell",
    "group": "ai",
    "title": "比火光早一秒",
    "tag": "星舟篇",
    "sec": 72,
    "vertical": false
  },
  {
    "id": "rest",
    "group": "ai",
    "title": "等一口气",
    "tag": "音乐盒篇",
    "sec": 60,
    "vertical": true
  },
  {
    "id": "tokyo",
    "group": "ai",
    "title": "别盖那张票",
    "tag": "东京篇",
    "sec": 84,
    "vertical": true
  },
  {
    "id": "beat",
    "group": "ai",
    "title": "婚礼还差一拍",
    "tag": "钟楼篇",
    "sec": 48,
    "vertical": true
  },
  {
    "id": "wedding",
    "group": "ai",
    "title": "婚礼之后",
    "tag": "Agent 协作",
    "sec": 274,
    "vertical": false
  },
  {
    "id": "archive",
    "group": "ai",
    "title": "雪夜的第八张调卷单",
    "tag": "档案馆篇",
    "sec": 45,
    "vertical": false
  },
  {
    "id": "remember",
    "group": "ai",
    "title": "夜间记忆档案馆",
    "tag": "记忆图解",
    "sec": 249,
    "vertical": false
  },
  {
    "id": "memory",
    "group": "ai",
    "title": "给明天的自己",
    "tag": "Agent 记忆七年",
    "sec": 883,
    "vertical": false
  },
  {
    "id": "roam",
    "group": "ai",
    "title": "海边放映室",
    "tag": "Pi Roam",
    "sec": 84,
    "vertical": true
  },
  {
    "id": "boris",
    "group": "ai",
    "title": "一只鱼，两张单？",
    "tag": "Boris 的 Claude Code 技巧",
    "sec": 208,
    "vertical": true
  },
  {
    "id": "newyear",
    "group": "ai",
    "title": "谁订了三十条鱼？",
    "tag": "2027 与应用创作",
    "sec": 275,
    "vertical": false
  },
  {
    "id": "oven",
    "group": "ai",
    "title": "最后一炉，烤哪两块？",
    "tag": "选择与决策",
    "sec": 54,
    "vertical": true
  }
];
