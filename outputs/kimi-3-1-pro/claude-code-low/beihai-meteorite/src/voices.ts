import type { VoiceCue } from "@agentbench/cinematic-player";

/** 唯一待配音清单；播放器据此生成全部语言字幕。 */
export const voiceCues: VoiceCue[] = [
  { id: "v001", kind: "narration", speaker: "旁白", text: "有些石头，在坠落之前，已经旅行了亿万年。", delivery: "低沉、缓慢，像从黑暗中浮现", start: 1.2, end: 5.8 },
  { id: "v002", kind: "narration", speaker: "旁白", text: "其中三块，将被重新带回星空。", delivery: "克制，尾音留悬念", start: 7.0, end: 10.8 },
  { id: "v003", kind: "dialogue", speaker: "收藏者", text: "您是军人吧。现在的军人，已经不太像军人了。", delivery: "热情、随和，端茶时闲聊", start: 15.0, end: 19.8 },
  { id: "v004", kind: "dialogue", speaker: "章北海", text: "您也曾经是的。", delivery: "平静、简短，带一点敬意", start: 20.4, end: 22.5 },
  { id: "v005", kind: "dialogue", speaker: "收藏者", text: "它们来自尘世之外。每拿到一块，就像去了一个新的世界。", delivery: "眼睛发亮，真诚地热爱", start: 24.0, end: 30.4 },
  { id: "v006", kind: "dialogue", speaker: "章北海", text: "不需要贵重。要比重大，不易破碎，最好能用机床加工。", delivery: "措辞精确，不显情绪", start: 32.0, end: 37.8 },
  { id: "v007", kind: "dialogue", speaker: "收藏者", text: "铁陨石。三块，十八万。", delivery: "商人报价，略微试探", start: 39.0, end: 42.2 },
  { id: "v008", kind: "dialogue", speaker: "章北海", text: "就这个价。算是我对要送的人的尊重。", delivery: "毫不还价，最后半句极轻", start: 43.0, end: 48.0 },
  { id: "v009", kind: "narration", speaker: "旁白", text: "他买下了一个收藏者的小世界，却没有说出自己的世界正在崩塌。", delivery: "温和中藏着不安", start: 49.5, end: 54.2 },
  { id: "v010", kind: "narration", speaker: "旁白", text: "切割、收集碎屑、拆下刀具。三十六段陨石，没有留下加工的来路。", delivery: "冷峻、随机械节奏推进", start: 65.0, end: 72.8 },
  { id: "v011", kind: "monologue", speaker: "章北海", text: "必须像一场意外。必须像宇宙自己伸出的手。", delivery: "内心独白，几乎耳语", start: 85.0, end: 90.5 },
  { id: "v012", kind: "narration", speaker: "旁白", text: "地下室的枪声证明：弹头穿过航天服后，会碎成再无痕迹的石头。", delivery: "枪声后进入，客观、压迫", start: 121.0, end: 128.8 },
  { id: "v013", kind: "broadcast", speaker: "太空军通报", text: "增援未来第一特遣队，章北海任指挥官。全体军官进入轨道实习。", delivery: "正式广播，冷静而遥远", start: 139.0, end: 146.5 },
  { id: "v014", kind: "narration", speaker: "旁白", text: "黄河站距他五公里。八十公里外的一号基地，仍以为他留在自己的舱室。", delivery: "空间感开阔，句尾收紧", start: 158.0, end: 166.0 },
  { id: "v015", kind: "monologue", speaker: "章北海", text: "脚下没有大地，四周只有空间。同地球、太阳和银河一样，只是存在着。", delivery: "缓慢、短暂地松弛", start: 169.0, end: 177.5 },
  { id: "v016", kind: "monologue", speaker: "父亲（记忆）", text: "北海，要多想。船要驶向哪里，比船有多大更重要。", delivery: "记忆里的父亲，温和而深远", start: 181.0, end: 188.8 },
  { id: "v017", kind: "radio", speaker: "会议主席", text: "诸位，合影之后，人类还要沿着我们熟悉的路，继续前进。", delivery: "无线电中略带失真，自信、鼓舞", start: 199.0, end: 205.5 },
  { id: "v018", kind: "radio", speaker: "老航天专家", text: "无工质辐射推进太冒险。化学推进，才是我们亲手验证过的道路。", delivery: "年长、诚恳而坚定，不含反派腔", start: 207.0, end: 214.5 },
  { id: "v019", kind: "monologue", speaker: "章北海", text: "他们曾用微薄的投入，推开太空时代的黎明，也被那段黎明禁锢。", delivery: "敬重与痛楚并存", start: 220.0, end: 227.8 },
  { id: "v020", kind: "monologue", speaker: "章北海", text: "为了通往恒星的飞船，这是我能做的。", delivery: "恢复冷静，决心不可动摇", start: 230.0, end: 235.0 },
  { id: "v021", kind: "radio", speaker: "摄影师", text: "前排请保持位置。面罩调透明，再等推进器的雾散开。", delivery: "隔着无线电指挥，专业、平常", start: 241.0, end: 247.5 },
  { id: "v022", kind: "narration", speaker: "旁白", text: "三十次闪光，没有一声枪响。陨石将在十秒后抵达。", delivery: "压低声音，射击停止后说", start: 270.8, end: 277.8 },
  { id: "v023", kind: "radio", speaker: "合影者", text: "陨石雨！是陨石雨！有人中弹！", delivery: "突发惊恐，多人无线电交叠感", start: 286.0, end: 290.8 },
  { id: "v024", kind: "radio", speaker: "摄影师", text: "全体撤回！拖住伤员，快回过渡舱！", delivery: "急促喊叫，推进器噪声中", start: 293.0, end: 298.0 },
  { id: "v025", kind: "narration", speaker: "旁白", text: "五个人被拖回黄河站。那三个名字，很快会从航天的未来里消失。", delivery: "不渲染血腥，冷峻、清楚", start: 300.0, end: 307.8 },
  { id: "v026", kind: "monologue", speaker: "章北海", text: "无辜……他们当然也是无辜的。", delivery: "第一次出现迟疑，但极轻", start: 311.0, end: 316.0 },
  { id: "v027", kind: "narration", speaker: "旁白", text: "他转向一号基地。心像周围的太空一样，寒冷而平静。", delivery: "缓慢收束，不作道德裁决", start: 321.0, end: 328.0 },
  { id: "v028", kind: "narration", speaker: "旁白", text: "一个人的选择沉入寂静。人类的航向，从此改变。", delivery: "终章，克制，留长余韵", start: 333.0, end: 339.2 }
];
