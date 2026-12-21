import type { VoiceCue } from "@agentbench/cinematic-player";

/**
 * The film's only speech manifest. Subtitles are rendered straight from it, and
 * each entry can be recorded and attached by `id`. No voice is synthesised.
 */
export const voiceCues: VoiceCue[] = [
  // I · 等日落
  { id: "v01", kind: "monologue", speaker: "章北海", text: "没有从哪里来。", delivery: "内心独白，极近、极轻，像呼吸的余音", start: 15.0, end: 17.4 },
  { id: "v02", kind: "monologue", speaker: "章北海", text: "也不想到哪里去。", delivery: "内心独白，平静，近乎舒展", start: 18.4, end: 20.9 },
  { id: "v03", kind: "monologue", speaker: "章北海", text: "离日落，还有十九分钟。", delivery: "内心独白，语气一收，变成在执行任务的人", start: 26.0, end: 28.9 },

  // II · 收藏者
  { id: "v04", kind: "broadcast", speaker: "收音机", text: "……航天系统高层会议将在黄河空间站举行，审定恒星际飞船方案。", delivery: "新闻播音腔，经老式收音机小喇叭，窄频、有底噪", start: 32.2, end: 39.4 },
  { id: "v05", kind: "dialogue", speaker: "收藏者", text: "您是军人吧。", delivery: "热情、笃定，边倒茶边抬头", start: 41.4, end: 43.2 },
  { id: "v06", kind: "dialogue", speaker: "章北海", text: "看得出来？", delivery: "微微一笑，不否认", start: 44.3, end: 45.8 },
  { id: "v07", kind: "dialogue", speaker: "收藏者", text: "现在的军人，都不太像军人了。您，我一眼就认得出来。", delivery: "爽朗，带老兵之间的亲近", start: 46.3, end: 51.0 },
  { id: "v08", kind: "dialogue", speaker: "收藏者", text: "它们来自尘世之外。", delivery: "声音放低，像介绍自己的孩子", start: 52.6, end: 55.0 },
  { id: "v09", kind: "dialogue", speaker: "收藏者", text: "每拿到一块，就像去了一个新的世界。", delivery: "沉醉，忘了面前还有客人", start: 55.6, end: 59.2 },
  { id: "v10", kind: "dialogue", speaker: "章北海", text: "地球就是一块大陨石。我手里这杯茶，也是陨石。", delivery: "温和，半开玩笑", start: 60.6, end: 65.6 },
  { id: "v11", kind: "dialogue", speaker: "收藏者", text: "呵呵，您这就开始砍价了。", delivery: "指着对方笑", start: 66.4, end: 69.0 },
  { id: "v12", kind: "dialogue", speaker: "收藏者", text: "说说看，要什么样的？", delivery: "笑意未收，进入正题", start: 70.6, end: 72.8 },
  { id: "v13", kind: "dialogue", speaker: "章北海", text: "要重。冲击之下，不能碎。", delivery: "平静，字字清楚，没有情绪", start: 74.0, end: 77.0 },
  { id: "v14", kind: "dialogue", speaker: "章北海", text: "还要，上得了车床。", delivery: "停顿后补上，语气更轻", start: 78.2, end: 80.4 },
  { id: "v15", kind: "dialogue", speaker: "收藏者", text: "……那就是铁陨石了。", delivery: "略一迟疑，随即转身去取", start: 82.0, end: 84.4 },
  { id: "v16", kind: "dialogue", speaker: "收藏者", text: "三块，十八万。", delivery: "试探，准备迎接还价", start: 90.0, end: 92.0 },
  { id: "v17", kind: "dialogue", speaker: "章北海", text: "好。", delivery: "没有半点停顿", start: 92.6, end: 93.6 },
  { id: "v18", kind: "dialogue", speaker: "收藏者", text: "我……是准备您还价的。", delivery: "尴尬地笑，良心不安", start: 95.0, end: 97.6 },
  { id: "v19", kind: "dialogue", speaker: "章北海", text: "不还了。算是对要送的人，表示尊重。", delivery: "郑重，目光落在石头上而不是人身上", start: 98.8, end: 103.2 },
  { id: "v20", kind: "dialogue", speaker: "收藏者", text: "收礼的人，有福气。", delivery: "真心祝福，浑然不觉", start: 105.4, end: 108.0 },

  // III · 日触地平
  { id: "v21", kind: "radio", speaker: "黄河站广播", text: "会议结束。请各位代表到三号出口，准备合影。", delivery: "女声站内广播，礼貌、公式化，经公共频道漏入耳机", start: 121.4, end: 126.4 },
  { id: "v22", kind: "monologue", speaker: "章北海", text: "每次会后，都要合影。", delivery: "内心独白，陈述一个研究了很久的规律", start: 129.0, end: 131.8 },

  // IV · 三十六发
  { id: "v23", kind: "monologue", speaker: "章北海", text: "碎了，就只是陨石。", delivery: "内心独白，验算完毕后的冷静", start: 200.6, end: 203.6 },

  // V · 不在场
  { id: "v24", kind: "radio", speaker: "一号基地系统", text: "章北海，定位正常。当前位置：舱室内。", delivery: "合成感的系统女声，毫无起伏", start: 213.6, end: 218.0 },

  // VI · 合影
  { id: "v25", kind: "radio", speaker: "摄影师", text: "各位领导，前排中间！后面的，靠拢一点！", delivery: "年轻、兴奋，无线电里略微过载", start: 228.0, end: 232.2 },
  { id: "v26", kind: "radio", speaker: "老总师", text: "当年，是一克一克地抠，才把第一颗星送上去的。", delivery: "老人，带笑的感慨，说给身边的年轻人听", start: 233.4, end: 238.4 },
  { id: "v27", kind: "radio", speaker: "老总师", text: "飞船也急不得。还是老路子，稳当。", delivery: "慈祥而不容置疑", start: 239.2, end: 243.0 },
  { id: "v28", kind: "monologue", speaker: "章北海", text: "他们开启了太空时代的黎明。", delivery: "内心独白，由衷的敬意", start: 244.4, end: 247.4 },
  { id: "v29", kind: "monologue", speaker: "章北海", text: "可是老路子，到不了恒星。", delivery: "内心独白，像宣读判决，却先判了自己", start: 249.0, end: 252.0 },
  { id: "v30", kind: "monologue", speaker: "章北海", text: "天灾，不挑人。", delivery: "内心独白，准星移向无关者时，几乎没有声音", start: 281.6, end: 283.9 },
  { id: "v31", kind: "monologue", speaker: "章北海", text: "十秒。", delivery: "内心独白，屏着气", start: 287.6, end: 288.9 },
  { id: "v32", kind: "radio", speaker: "摄影师", text: "都别动啊——看这边！", delivery: "愉快地招呼，无线电", start: 290.2, end: 292.4 },
  { id: "v33", kind: "monologue", speaker: "章北海", text: "别动。", delivery: "内心独白，与摄影师同一句话，却是祈祷", start: 292.9, end: 294.2 },
  { id: "v34", kind: "radio", speaker: "摄影师", text: "三——二——", delivery: "拖长的倒数，「一」没有来得及出口", start: 295.7, end: 298.0 },
  { id: "v35", kind: "scene", speaker: "合影的人们（口型）", text: "陨石雨！", delivery: "无声；仅由口型读出，后期可保留静默", start: 313.4, end: 316.0 },

  // VII · 归处
  { id: "v36", kind: "monologue", speaker: "章北海", text: "爸。", delivery: "内心独白，全片唯一一次柔软", start: 325.4, end: 326.6 },
  { id: "v37", kind: "monologue", speaker: "章北海", text: "我做了我能做的。", delivery: "内心独白，不求宽恕，只是报告", start: 327.6, end: 330.2 },
  { id: "v38", kind: "broadcast", speaker: "收音机", text: "……黄河空间站遭遇微陨石群撞击，五名航天工作者伤亡。", delivery: "新闻播音腔，沉痛而程式化，老收音机窄频", start: 332.8, end: 337.4 },
  { id: "v39", kind: "broadcast", speaker: "收音机", text: "专家称，这是一场无法预料的天灾。", delivery: "同上；「天灾」二字落在三处空位上", start: 338.0, end: 341.2 },
  { id: "v40", kind: "scene", speaker: "收藏者", text: "它们来自尘世之外。", delivery: "回声般的旧话重现，比第一次更慢、更远", start: 348.0, end: 351.0 },
];
