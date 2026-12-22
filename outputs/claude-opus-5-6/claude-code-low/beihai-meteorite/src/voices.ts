import type { VoiceCue } from "@agentbench/cinematic-player";

/** 全片总时长（秒），含片头片尾。硬上限 360。 */
export const DURATION = 342;

/** 唯一的语音清单：字幕由它直接驱动，后期按 id 逐条配音。 */
export const voiceCues: VoiceCue[] = [
  // 序幕
  { id: "v01", kind: "radio", speaker: "周屿", text: "师父，这一排，就剩最后一颗了。", delivery: "年轻，带笑，干活时微喘；无线电音质", start: 3, end: 6.8 },
  { id: "v02", kind: "radio", speaker: "无线电", text: "天要黑了，先回来。", delivery: "年长男声，平淡，似乎有话没说完；此时不露身份", start: 9.6, end: 12.2 },
  { id: "v03", kind: "dialogue", speaker: "周屿", text: "再拧一圈，就回。", delivery: "轻快，像在哄长辈", start: 12.8, end: 15.6 },
  { id: "v04", kind: "radio", speaker: "无线电", text: "阿屿？", delivery: "随口一叫，还没意识到出事", start: 28.6, end: 30 },
  { id: "v05", kind: "radio", speaker: "无线电", text: "……阿屿？", delivery: "声音压低，已经知道不会有回答", start: 31.4, end: 33.6 },
  // 证物室
  { id: "v06", kind: "dialogue", speaker: "郝成钧", text: "三个月了。微流星体，天灾。报告是我签的字。", delivery: "疲惫、公事公办，把句子切得很短", start: 42, end: 47.6 },
  { id: "v07", kind: "dialogue", speaker: "闻溪", text: "天上的石头，打不出这么圆的孔。", delivery: "不看对方，像在对证物说话", start: 51, end: 55.4 },
  { id: "v08", kind: "dialogue", speaker: "郝成钧", text: "他是我徒弟。你以为我不想有个人可以恨？", delivery: "第一次泄出情绪，随即收住", start: 57.2, end: 62.6 },
  { id: "v09", kind: "dialogue", speaker: "闻溪", text: "那就让我，把它重新打一遍。", delivery: "平静，不是请求", start: 65, end: 68.6 },
  // 车床
  { id: "v10", kind: "monologue", speaker: "闻溪", text: "一枚石头。一枚陨铁。", delivery: "近乎自语，与刀具进给同节奏", start: 80, end: 83.8 },
  { id: "v11", kind: "monologue", speaker: "闻溪", text: "第三枚，用船上自己的铆钉钢。", delivery: "说到“自己”时略停", start: 94.4, end: 98.8 },
  // 地下室
  { id: "v12", kind: "dialogue", speaker: "闻溪", text: "布，海绵，管路，再一层布。和他那天穿的一样。", delivery: "清点口吻，末句轻下去", start: 102.6, end: 108.2 },
  { id: "v13", kind: "dialogue", speaker: "闻溪", text: "石头，碎了。", delivery: "记录口吻，耳鸣未退", start: 122.2, end: 124.8 },
  { id: "v14", kind: "dialogue", speaker: "闻溪", text: "陨铁，撕开了。", delivery: "记录口吻，更慢", start: 130, end: 132.6 },
  { id: "v15", kind: "dialogue", speaker: "闻溪", text: "……一样圆。", delivery: "几乎无声", start: 142, end: 144.4 },
  { id: "v16", kind: "monologue", speaker: "闻溪", text: "打中他的东西，不是从天上来的。", delivery: "确认，而非惊讶；发冷", start: 145.6, end: 149.6 },
  // 船坞
  { id: "v17", kind: "broadcast", speaker: "船坞广播", text: "远岸号工地提醒：距离日落，还有十九分钟。", delivery: "女声合成播报，明亮、例行", start: 152.4, end: 157.6 },
  { id: "v18", kind: "dialogue", speaker: "闻溪", text: "四一一四。四一一五。四一一六……", delivery: "边走边数，头盔内闷响", start: 162.6, end: 168 },
  { id: "v19", kind: "dialogue", speaker: "闻溪", text: "四一一七，是空的。", delivery: "停步，气息一顿", start: 171, end: 174 },
  { id: "v20", kind: "dialogue", speaker: "闻溪", text: "天一黑，船壳冷缩。每一颗，都在往外挤。", delivery: "手掌贴着船壳，边听边明白过来", start: 179.4, end: 185.4 },
  { id: "v21", kind: "chatter", speaker: "工人", text: "快点儿，今天食堂有饺子！", delivery: "公共频道里的吆喝，远处有人笑", start: 188.2, end: 191.6 },
  { id: "v22", kind: "radio", speaker: "闻溪", text: "郝总，这条船在朝自己的工人开火。叫他们停下！", delivery: "急，但咬字清楚", start: 195, end: 200 },
  { id: "v23", kind: "dialogue", speaker: "郝成钧", text: "停工要三方签字。最快，四十分钟。", delivery: "熟练的推托，自己也不信", start: 200.6, end: 204.4 },
  { id: "v24", kind: "dialogue", speaker: "闻溪", text: "离天黑只剩四分钟。你早就知道，是不是？", delivery: "前句急，后句忽然很轻", start: 205, end: 210 },
  { id: "v25", kind: "dialogue", speaker: "郝成钧", text: "十一年，三千个人。现在停下，就再也不会开工了。", delivery: "像背过许多遍的理由，声音发空", start: 211.2, end: 217 },
  { id: "v26", kind: "radio", speaker: "闻溪", text: "他也是三千分之一。", delivery: "低，稳，不留余地", start: 218, end: 220.8 },
  { id: "v27", kind: "dialogue", speaker: "闻溪", text: "有一种警报，不用签字。", delivery: "下了决心，近乎苦笑", start: 222.4, end: 225.6 },
  { id: "v28", kind: "radio", speaker: "闻溪", text: "微流星警报！全员进舱！", delivery: "全频道大喊，她在说那个谎", start: 227.4, end: 230.8 },
  { id: "v29", kind: "chatter", speaker: "工人", text: "流星？哪儿来的流星？", delivery: "慌乱，多人频道重叠", start: 232, end: 234.4 },
  { id: "v30", kind: "broadcast", speaker: "船坞广播", text: "微流星警报。请立即进舱。", delivery: "同一女声，仍然明亮，因此更可怖", start: 235, end: 238.6 },
  // 日落
  { id: "v31", kind: "radio", speaker: "航天服", text: "气压下降。剩余九十秒。", delivery: "合成提示音，毫无感情", start: 256.6, end: 260 },
  { id: "v32", kind: "scene", speaker: "周屿", text: "师父，四一一七又松了。天一黑，它就响。", delivery: "旧录音，三个月前；仍是那种带笑的口气", start: 263, end: 268 },
  { id: "v33", kind: "scene", speaker: "郝成钧", text: "知道了。先收工。", delivery: "旧录音里的自己，漫不经心", start: 268.4, end: 270.8 },
  { id: "v34", kind: "radio", speaker: "郝成钧", text: "抓住我。", delivery: "粗重喘息，十年没穿过航天服", start: 280.6, end: 282.6 },
  { id: "v35", kind: "radio", speaker: "郝成钧", text: "我欠他一个。不能再欠一个。", delivery: "头盔相抵，声音由面罩直接传过去", start: 284.2, end: 288.4 },
  // 改写
  { id: "v36", kind: "dialogue", speaker: "郝成钧", text: "原因，怎么写？", delivery: "嘶哑，手停在键盘上", start: 290.8, end: 293 },
  { id: "v37", kind: "dialogue", speaker: "闻溪", text: "写实话。", delivery: "极轻", start: 294, end: 296 },
  { id: "v38", kind: "dialogue", speaker: "郝成钧", text: "……我早就知道。", delivery: "一个字一个字，与打字同步", start: 300.4, end: 304 },
  // 尾声
  { id: "v39", kind: "dialogue", speaker: "闻溪", text: "再拧一圈，就回。", delivery: "替他说完，带一点他的语气", start: 311, end: 314 },
];
