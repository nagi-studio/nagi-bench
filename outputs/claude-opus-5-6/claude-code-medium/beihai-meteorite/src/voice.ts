import type { VoiceCue } from "@agentbench/cinematic-player";

/**
 * The film's complete speech manifest and the only source of its subtitles.
 * To dub a line, attach audio by `id` between `start` and `end`.
 */
export const voiceCues: VoiceCue[] = [
  // I. The collector
  { id: "a01", kind: "dialogue", speaker: "收藏者", text: "您是军人吧？", delivery: "没有回头，对着玻璃里的倒影说；热络而笃定", start: 13.6, end: 15.2 },
  { id: "a02", kind: "dialogue", speaker: "章北海", text: "您也当过兵。", delivery: "平静，带一点笑意，陈述而非反问", start: 15.7, end: 17.3 },
  { id: "a03", kind: "dialogue", speaker: "收藏者", text: "测绘局，干了大半辈子。后来，就迷上了这些天外来的东西。", delivery: "自得其乐，说到“天外”时放慢", start: 18.0, end: 23.6 },
  { id: "a04", kind: "dialogue", speaker: "收藏者", text: "您想要什么样的？", delivery: "生意人的轻快", start: 24.4, end: 26.0 },
  { id: "a05", kind: "dialogue", speaker: "章北海", text: "比重大，受冲击不易碎，能上车床。", delivery: "像在念技术指标，每一项之间停顿均匀", start: 26.9, end: 31.0 },
  { id: "a06", kind: "dialogue", speaker: "收藏者", text: "那就是铁陨石了。……要雕东西？", delivery: "前半句内行，后半句好奇", start: 32.4, end: 35.8 },
  { id: "a07", kind: "dialogue", speaker: "章北海", text: "算是吧。这样大的，要三块。", delivery: "含混带过，数字却很清楚", start: 37.0, end: 40.2 },
  { id: "a08", kind: "dialogue", speaker: "收藏者", text: "三块，十八万。", delivery: "试探着报价，尾音悬着", start: 41.8, end: 43.6 },
  { id: "a09", kind: "dialogue", speaker: "章北海", text: "账号给我。", delivery: "没有任何停顿", start: 44.3, end: 45.7 },
  { id: "a10", kind: "dialogue", speaker: "收藏者", text: "呵……其实，我是等着您还价的。", delivery: "尴尬地笑，声音低下去", start: 47.2, end: 50.4 },
  { id: "a11", kind: "dialogue", speaker: "章北海", text: "不还了。就算是对要送的人，表示尊重。", delivery: "郑重，几乎温和；观众此刻应当相信他", start: 51.6, end: 56.0 },
  { id: "a12", kind: "dialogue", speaker: "收藏者", text: "能收到这份礼的，一定是了不起的人。", delivery: "由衷地", start: 57.8, end: 61.2 },
  { id: "a13", kind: "dialogue", speaker: "章北海", text: "是。非常了不起。", delivery: "长停顿之后，第一次避开对方的眼睛", start: 63.4, end: 65.8 },
  { id: "a14", kind: "dialogue", speaker: "章北海", text: "地球也是星尘聚成的。连这杯茶，也是陨石。", delivery: "看着茶面，轻声，像说给自己听", start: 68.2, end: 73.4 },
  // II. Waiting for sunset
  { id: "b01", kind: "broadcast", speaker: "黄河站广播", text: "航天系统高层会议今日闭幕。请各位代表做好准备，日落时分，出舱合影。", delivery: "标准女声播报，经无线电带宽压缩，礼貌而无情绪", start: 78.6, end: 86.2 },
  { id: "b02", kind: "monologue", speaker: "章北海", text: "我在等日落。", delivery: "头盔内，贴耳，夹在两次呼吸之间", start: 90.0, end: 92.0 },
  { id: "b03", kind: "broadcast", speaker: "一号基地广播", text: "自动点名。章北海：定位信号正常，在舱。", delivery: "合成感的自动播报，“在舱”二字短促", start: 96.2, end: 100.4 },
  { id: "c01", kind: "monologue", speaker: "章北海", text: "四十亿年，它才落到地上。", delivery: "低声，被机床声半掩", start: 119.0, end: 122.0 },
  { id: "c02", kind: "monologue", speaker: "章北海", text: "一个晚上，我把它改成了别的东西。", delivery: "陈述事实，不带评价", start: 129.6, end: 133.0 },
  { id: "d01", kind: "radio", speaker: "总设计师", text: "造了一辈子火箭，今天才算真正上了天。", delivery: "公共频道，老人的笑声带着喘", start: 143.6, end: 147.4 },
  { id: "d02", kind: "radio", speaker: "老院士", text: "老徐，把腿收一收，都飘到我前头来了。", delivery: "公共频道，慢条斯理地打趣", start: 147.9, end: 151.4 },
  { id: "d03", kind: "radio", speaker: "总指挥", text: "会上定了，还是先搞工质推进。一步一步来，稳当。", delivery: "公共频道，拍板的语气，务实，沉着", start: 152.6, end: 157.6 },
  { id: "d04", kind: "monologue", speaker: "章北海", text: "一步一步，走不到别的恒星。", delivery: "没有愤怒，只有计算", start: 159.0, end: 162.2 },
  { id: "d05", kind: "monologue", speaker: "章北海", text: "太空时代的门，是他们推开的。现在，他们挡在门口。", delivery: "前半句是敬意，后半句是判决", start: 163.2, end: 168.4 },
  // III. The basement
  { id: "e01", kind: "monologue", speaker: "章北海", text: "都碎成了石子。看不出加工的痕迹。", delivery: "枪声后的耳鸣里，声音发闷", start: 206.2, end: 209.8 },
  { id: "e02", kind: "monologue", speaker: "章北海", text: "还剩三十二发。", delivery: "清点，极轻", start: 212.6, end: 214.4 },
  // IV. The portrait
  { id: "f01", kind: "radio", speaker: "摄影师", text: "各位首长，再往外飞一点，把整个站拍进来。", delivery: "年轻，兴奋，努力显得稳重", start: 222.0, end: 226.0 },
  { id: "f02", kind: "radio", speaker: "摄影师", text: "太阳不刺眼了，请把面罩调成透明。笑一笑！", delivery: "招呼合影的熟练腔调", start: 229.2, end: 233.6 },
  { id: "f03", kind: "radio", speaker: "老院士", text: "拍清楚点儿，我孙女要在天上找我呢。", delivery: "慈爱，自嘲", start: 235.2, end: 238.6 },
  { id: "f04", kind: "radio", speaker: "总设计师", text: "好找，笑得最傻的那个。", delivery: "接得很快，众人轻笑", start: 239.2, end: 241.6 },
  { id: "f05", kind: "radio", speaker: "摄影师", text: "后排还没站好。前排的首长稍等——先别动。", delivery: "“先别动”三个字格外清楚", start: 257.4, end: 261.4 },
  { id: "f06", kind: "radio", speaker: "总设计师", text: "那边……是不是有颗星星在闪？", delivery: "随口一问，眯着眼", start: 268.0, end: 270.6 },
  { id: "f07", kind: "radio", speaker: "老院士", text: "……太空里的星星，是不闪的。", delivery: "职业本能先于理解；说完自己也怔住", start: 271.8, end: 274.8 },
  { id: "f08", kind: "monologue", speaker: "章北海", text: "飞到那里，要十秒。", delivery: "屏住呼吸说出来的", start: 276.2, end: 278.2 },
  { id: "f09", kind: "radio", speaker: "摄影师", text: "都别动——三，", delivery: "欢快，拖长", start: 279.6, end: 281.4 },
  { id: "f10", kind: "radio", speaker: "摄影师", text: "二，", delivery: "欢快", start: 281.9, end: 282.8 },
  { id: "f11", kind: "radio", speaker: "摄影师", text: "一。", delivery: "快门同时落下，无线电随之中断", start: 283.4, end: 284.2 },
  { id: "g01", kind: "radio", speaker: "年轻代表", text: "陨石雨！", delivery: "破音的惊叫，频道过载", start: 291.0, end: 292.4 },
  { id: "g02", kind: "radio", speaker: "摄影师", text: "是陨石雨！回舱！快回舱！", delivery: "急促，喘，盖过警报", start: 292.8, end: 295.4 },
  { id: "g03", kind: "radio", speaker: "年轻代表", text: "徐总！徐总您说话啊！", delivery: "哭腔；说到一半被人为切断", start: 296.4, end: 298.8 },
  // V. Afterwards
  { id: "h01", kind: "monologue", speaker: "章北海", text: "有几发，我故意打偏了。", delivery: "平，冷，没有辩解", start: 302.0, end: 304.4 },
  { id: "h02", kind: "monologue", speaker: "章北海", text: "这样，才像天灾。", delivery: "更轻，几乎只剩气声", start: 305.4, end: 307.4 },
  { id: "h03", kind: "monologue", speaker: "章北海", text: "爸爸。我能做的，都做了。", delivery: "唯一一次声音不稳；“爸爸”之后停很久", start: 312.6, end: 316.2 },
  { id: "h04", kind: "broadcast", speaker: "新闻广播", text: "黄河空间站日前遭遇罕见陨石雨，五位航天前辈不幸遇难。残留碎片经检验，均为天然铁陨石。", delivery: "老式收音机里的庄重播报，略有杂音", start: 321.2, end: 330.6 },
  { id: "h05", kind: "dialogue", speaker: "收藏者", text: "……了不起的人。", delivery: "声音很轻，是问句，也是答案", start: 335.4, end: 337.6 },
];
