import { ExamPaper } from '../types/exam';

export const examSelfTest: ExamPaper = {
  id: 'self-test',
  title: '背诵方案全真自测卷',
  subtitle: '单选40 + 多选10 + 判断40 · 满分100分',
  description: '完整收录《毛概期末复习背诵方案》第四部分全部 90 道自测题，按真实考试题型配比设计，适合二轮背诵后闭卷检验记忆效果。',
  badge: '背诵自测',
  durationMinutes: 90,
  questions: [
  {
    "id": "self-01",
    "paperId": "self-test",
    "number": 1,
    "type": "single",
    "stem": "毛泽东首次明确提出\"马克思主义中国化\"命题的会议是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "遵义会议"
      },
      {
        "key": "B",
        "text": "党的六届六中全会"
      },
      {
        "key": "C",
        "text": "党的七大"
      },
      {
        "key": "D",
        "text": "党的八大"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "1938 年，毛泽东在党的六届六中全会上作《论新阶段》报告，正式提出“马克思主义的中国化”命题（注意区分：1945 年党的七大才确立毛泽东思想为指导思想，遵义会议是确立毛泽东领导地位，切勿张冠李戴）。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-02",
    "paperId": "self-test",
    "number": 2,
    "type": "single",
    "stem": "马克思主义中国化时代化的科学内涵不包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "用马克思主义解决中国实际问题"
      },
      {
        "key": "B",
        "text": "把中国经验上升为理论"
      },
      {
        "key": "C",
        "text": "用中国人民喜闻乐见的民族语言阐述马克思主义"
      },
      {
        "key": "D",
        "text": "照搬苏联经验"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "马克思主义中国化时代化强调从中国实际出发，包含用马克思主义解决中国实际问题、把中国实践经验上升为理论、用民族语言阐述形成中国风格三层内涵；“照搬苏联经验”是典型的教条主义，恰恰与马克思主义中国化背道而驰。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-03",
    "paperId": "self-test",
    "number": 3,
    "type": "single",
    "stem": "毛泽东思想形成的时代主题是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "和平与发展"
      },
      {
        "key": "B",
        "text": "战争与革命"
      },
      {
        "key": "C",
        "text": "改革与开放"
      },
      {
        "key": "D",
        "text": "竞争与合作"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "19 世纪末 20 世纪初，世界进入帝国主义和无产阶级革命时代，“战争与革命”成为时代主题，这是毛泽东思想形成的时代背景（注意与邓小平理论及中特理论体系对应的“和平与发展”严格区分）。",
    "chapterId": "ch1",
    "knowledgeIds": [
      3
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-04",
    "paperId": "self-test",
    "number": 4,
    "type": "single",
    "stem": "毛泽东思想形成发展的理论基础是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "中国革命和建设的实践"
      },
      {
        "key": "B",
        "text": "马克思列宁主义"
      },
      {
        "key": "C",
        "text": "中国传统文化"
      },
      {
        "key": "D",
        "text": "苏联经验"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "马克思列宁主义是毛泽东思想形成发展的理论基础（1917 年俄国十月革命给中国送来了马克思列宁主义）；中国革命和建设的成功实践则是毛泽东思想的“实践基础”，审题时务必分清“理论基础”还是“实践基础”。",
    "chapterId": "ch1",
    "knowledgeIds": [
      3
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-05",
    "paperId": "self-test",
    "number": 5,
    "type": "single",
    "stem": "毛泽东思想形成发展的实践基础是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "马克思列宁主义"
      },
      {
        "key": "B",
        "text": "俄国十月革命"
      },
      {
        "key": "C",
        "text": "中国共产党领导人民进行革命和建设的成功实践"
      },
      {
        "key": "D",
        "text": "西方资产阶级思想"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "中国共产党领导人民进行革命和建设的成功实践，是毛泽东思想形成发展的实践基础；而“马克思列宁主义”是理论基础，不要把理论基础与实践基础混选。",
    "chapterId": "ch1",
    "knowledgeIds": [
      3
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-06",
    "paperId": "self-test",
    "number": 6,
    "type": "single",
    "stem": "毛泽东思想的精髓是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "群众路线"
      },
      {
        "key": "B",
        "text": "独立自主"
      },
      {
        "key": "C",
        "text": "实事求是"
      },
      {
        "key": "D",
        "text": "解放思想"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "毛泽东思想活的灵魂包括实事求是、群众路线、独立自主三个基本方面，其中“实事求是”是毛泽东思想的基本点、精髓（对比记忆：邓小平理论的精髓才是“解放思想、实事求是”）。",
    "chapterId": "ch1",
    "knowledgeIds": [
      4
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-07",
    "paperId": "self-test",
    "number": 7,
    "type": "single",
    "stem": "\"一切为了群众，一切依靠群众，从群众中来，到群众中去\"指的是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "实事求是"
      },
      {
        "key": "B",
        "text": "群众路线"
      },
      {
        "key": "C",
        "text": "独立自主"
      },
      {
        "key": "D",
        "text": "统一战线"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "“一切为了群众，一切依靠群众，从群众中来，到群众中去”是群众路线的完整表述，群众路线是党的生命线和根本工作路线（属于毛泽东思想活的灵魂，不是三大法宝）。",
    "chapterId": "ch1",
    "knowledgeIds": [
      4
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-08",
    "paperId": "self-test",
    "number": 8,
    "type": "single",
    "stem": "区别新旧两种不同范畴民主主义革命的根本标志是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "革命对象"
      },
      {
        "key": "B",
        "text": "革命动力"
      },
      {
        "key": "C",
        "text": "革命领导权"
      },
      {
        "key": "D",
        "text": "革命方法"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "区别新旧两种不同范畴的民主主义革命的根本标志，是革命的领导权掌握在无产阶级手中还是掌握在资产阶级手中（教材 P49 原文；革命对象、动力、前途等都不是根本标志）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-09",
    "paperId": "self-test",
    "number": 9,
    "type": "single",
    "stem": "新民主主义革命的性质是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "无产阶级社会主义革命"
      },
      {
        "key": "B",
        "text": "资产阶级民主主义革命"
      },
      {
        "key": "C",
        "text": "农民革命"
      },
      {
        "key": "D",
        "text": "民族解放运动"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "近代中国半殖民地半封建社会的性质和反帝反封建的任务，决定了新民主主义革命的性质仍是资产阶级民主主义革命（新式、特殊的），而不是无产阶级社会主义革命；不要因“无产阶级领导”就误选社会主义革命。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-10",
    "paperId": "self-test",
    "number": 10,
    "type": "single",
    "stem": "新民主主义革命的前途是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "资本主义"
      },
      {
        "key": "B",
        "text": "社会主义"
      },
      {
        "key": "C",
        "text": "新民主主义社会"
      },
      {
        "key": "D",
        "text": "共产主义"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "新民主主义革命由无产阶级及其政党领导、处于世界无产阶级社会主义革命时代，因此其革命前途是社会主义（而不是资本主义）；记住配对：性质=资产阶级民主主义革命，前途=社会主义。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-11",
    "paperId": "self-test",
    "number": 11,
    "type": "single",
    "stem": "中国革命的中心问题是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "农民问题"
      },
      {
        "key": "B",
        "text": "无产阶级领导权"
      },
      {
        "key": "C",
        "text": "武装斗争"
      },
      {
        "key": "D",
        "text": "土地问题"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "无产阶级的领导权是中国革命的中心问题，也是新民主主义革命理论的核心问题（教材 P49 原文；注意不要与“农民问题”混淆，农民问题是中国革命的基本问题）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-12",
    "paperId": "self-test",
    "number": 12,
    "type": "single",
    "stem": "中国革命的基本问题是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "农民问题"
      },
      {
        "key": "B",
        "text": "工人问题"
      },
      {
        "key": "C",
        "text": "知识分子问题"
      },
      {
        "key": "D",
        "text": "民族资产阶级问题"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "农民问题是中国革命的基本问题，新民主主义革命实质上就是党领导下的农民革命（对比区分：中心/核心问题=无产阶级领导权，基本问题=农民问题，基本内容=土地革命）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-13",
    "paperId": "self-test",
    "number": 13,
    "type": "single",
    "stem": "新民主主义革命最基本的动力是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "农民阶级"
      },
      {
        "key": "B",
        "text": "城市小资产阶级"
      },
      {
        "key": "C",
        "text": "无产阶级"
      },
      {
        "key": "D",
        "text": "民族资产阶级"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "新民主主义革命的动力包括无产阶级、农民阶级、城市小资产阶级和民族资产阶级。其中，无产阶级是中国革命“最基本的动力”和领导力量；农民阶级则是“主力军”，切勿把两者对调。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-14",
    "paperId": "self-test",
    "number": 14,
    "type": "single",
    "stem": "新民主主义革命的主力军是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "无产阶级"
      },
      {
        "key": "B",
        "text": "农民阶级"
      },
      {
        "key": "C",
        "text": "民族资产阶级"
      },
      {
        "key": "D",
        "text": "知识分子"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "农民占旧中国人口的绝大多数，是中国革命的“主力军”（其中贫雇农是无产阶级最可靠的同盟军，中农是可靠的同盟军）；而“最基本的动力”才是无产阶级。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-15",
    "paperId": "self-test",
    "number": 15,
    "type": "single",
    "stem": "新民主主义革命的首要对象是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "封建主义"
      },
      {
        "key": "B",
        "text": "官僚资本主义"
      },
      {
        "key": "C",
        "text": "帝国主义"
      },
      {
        "key": "D",
        "text": "民族资产阶级"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "近代中国革命对象是帝国主义、封建主义和官僚资本主义三座大山，其中帝国主义是中国革命的“首要对象”（帝国主义和中华民族的矛盾也是最主要的矛盾）；民族资产阶级是动力而非对象。",
    "chapterId": "ch2",
    "knowledgeIds": [
      6
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-16",
    "paperId": "self-test",
    "number": 16,
    "type": "single",
    "stem": "新民主主义国家的国体是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "无产阶级专政"
      },
      {
        "key": "B",
        "text": "资产阶级专政"
      },
      {
        "key": "C",
        "text": "各革命阶级联合专政"
      },
      {
        "key": "D",
        "text": "人民代表大会制度"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "新民主主义国家的国体是无产阶级领导的、以工农联盟为基础的各革命阶级联合专政（教材 P52–53；老师反复强调 1949 年新中国不是无产阶级专政！D 项人民代表大会制度则是“政体”）。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16,
      8
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-17",
    "paperId": "self-test",
    "number": 17,
    "type": "single",
    "stem": "与新民主主义国体相适应的政体是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "议会制"
      },
      {
        "key": "B",
        "text": "民主集中制的人民代表大会制度"
      },
      {
        "key": "C",
        "text": "多党制"
      },
      {
        "key": "D",
        "text": "政治协商制度"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "与新民主主义各革命阶级联合专政的国体相适应的政体，是实行民主集中制的人民代表大会制度（教材 P53 原文；记住配对：国体=各革命阶级联合专政，政体=民主集中制的人民代表大会制度）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-18",
    "paperId": "self-test",
    "number": 18,
    "type": "single",
    "stem": "新民主主义经济纲领中极具特色的一项内容是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "没收地主土地"
      },
      {
        "key": "B",
        "text": "没收官僚资本"
      },
      {
        "key": "C",
        "text": "保护民族工商业"
      },
      {
        "key": "D",
        "text": "统购统销"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "新民主主义三大经济纲领各自定位明确：没收封建地主土地归农民所有是“主要内容”；没收官僚资本归国家所有兼具“双重性质”；保护民族工商业是“极具特色的一项内容”（教材 P54）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-19",
    "paperId": "self-test",
    "number": 19,
    "type": "single",
    "stem": "新民主主义文化的特征不包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "民族的"
      },
      {
        "key": "B",
        "text": "科学的"
      },
      {
        "key": "C",
        "text": "大众的"
      },
      {
        "key": "D",
        "text": "传统的"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "新民主主义文化是无产阶级领导的人民大众的反帝反封建的文化，三大核心特征是“民族的、科学的、大众的”（教材 P54），不包含“传统的”（常见干扰项还有“革命的”“进步的”）。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-20",
    "paperId": "self-test",
    "number": 20,
    "type": "single",
    "stem": "新民主主义革命的三大法宝是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "实事求是、群众路线、独立自主"
      },
      {
        "key": "B",
        "text": "统一战线、武装斗争、党的建设"
      },
      {
        "key": "C",
        "text": "土地革命、武装斗争、根据地建设"
      },
      {
        "key": "D",
        "text": "政治纲领、经济纲领、文化纲领"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "1939 年毛泽东在《〈共产党人〉发刊词》中总结中国革命的三大法宝是“统一战线、武装斗争、党的建设”。注意排除 A 项（实事求是、群众路线、独立自主是“活的灵魂”）和 C 项（工农武装割据三要素）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      10
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-21",
    "paperId": "self-test",
    "number": 21,
    "type": "single",
    "stem": "新民主主义社会的性质是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "独立的社会形态"
      },
      {
        "key": "B",
        "text": "过渡性社会"
      },
      {
        "key": "C",
        "text": "社会主义社会的初级阶段"
      },
      {
        "key": "D",
        "text": "资本主义社会"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "从 1949 年新中国成立到 1956 年底社会主义改造基本完成，我国属于新民主主义社会；它不是一个独立的社会形态，而是由新民主主义向社会主义转变的“过渡性社会”形态（教材 P67）。",
    "chapterId": "ch3",
    "knowledgeIds": [
      11
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-22",
    "paperId": "self-test",
    "number": 22,
    "type": "single",
    "stem": "党在过渡时期总路线的主体是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "对农业的社会主义改造"
      },
      {
        "key": "B",
        "text": "社会主义工业化"
      },
      {
        "key": "C",
        "text": "对资本主义工商业的改造"
      },
      {
        "key": "D",
        "text": "手工业合作化"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "党在过渡时期的总路线概括为“一化三改”，比喻为鸟的“主体”和“两翼”：其中“一化”（社会主义工业化）是主体，“三改”（对农业、手工业、资本主义工商业的改造）是两翼（教材 P72）。",
    "chapterId": "ch3",
    "knowledgeIds": [
      12,
      11
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-23",
    "paperId": "self-test",
    "number": 23,
    "type": "single",
    "stem": "农业社会主义改造中具有半社会主义性质的阶段是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "互助组"
      },
      {
        "key": "B",
        "text": "初级社"
      },
      {
        "key": "C",
        "text": "高级社"
      },
      {
        "key": "D",
        "text": "人民公社"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "农业社会主义改造三个阶段性质一一对应：互助组=社会主义萌芽性质；初级农业生产合作社（土地入股、统一经营）=半社会主义性质；高级农业生产合作社（取消土地报酬、按劳分配）=完全社会主义性质。",
    "chapterId": "ch3",
    "knowledgeIds": [
      13
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-24",
    "paperId": "self-test",
    "number": 24,
    "type": "single",
    "stem": "对资本主义工商业进行社会主义改造采取的方法是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "暴力没收"
      },
      {
        "key": "B",
        "text": "和平赎买"
      },
      {
        "key": "C",
        "text": "统购统销"
      },
      {
        "key": "D",
        "text": "公私合营"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "对资本主义工商业实行“和平赎买”的方法（教材 P80），而非暴力没收；注意和平赎买仅针对资本主义工商业，农业和手工业采取的是自愿互利、走合作化道路。",
    "chapterId": "ch3",
    "knowledgeIds": [
      14
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-25",
    "paperId": "self-test",
    "number": 25,
    "type": "single",
    "stem": "\"四马分肥\"中资方红利大体占（ ）。",
    "options": [
      {
        "key": "A",
        "text": "1/2"
      },
      {
        "key": "B",
        "text": "1/3"
      },
      {
        "key": "C",
        "text": "1/4"
      },
      {
        "key": "D",
        "text": "1/5"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "在初级国家资本主义和个别企业公私合营阶段，企业利润按国家所得税、企业公积金、工人福利费、资方红利四方面分配，即“四马分肥”，其中资方红利大体占 1/4（教材 P82）。",
    "chapterId": "ch3",
    "knowledgeIds": [
      14
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-26",
    "paperId": "self-test",
    "number": 26,
    "type": "single",
    "stem": "《论十大关系》确定的基本方针是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "以阶级斗争为纲"
      },
      {
        "key": "B",
        "text": "调动一切积极因素为社会主义建设服务"
      },
      {
        "key": "C",
        "text": "独立自主、自力更生"
      },
      {
        "key": "D",
        "text": "以苏为鉴"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "1956 年 4 月毛泽东发表《论十大关系》，确立了“调动一切积极因素为社会主义事业服务（建设服务）”的基本方针，标志着党探索中国社会主义建设道路的良好开端。",
    "chapterId": "ch4",
    "knowledgeIds": [
      15
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-27",
    "paperId": "self-test",
    "number": 27,
    "type": "single",
    "stem": "敌我矛盾的性质是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "非对抗性矛盾"
      },
      {
        "key": "B",
        "text": "对抗性矛盾"
      },
      {
        "key": "C",
        "text": "人民内部矛盾"
      },
      {
        "key": "D",
        "text": "主要矛盾"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "敌我矛盾是人民同敌视和破坏社会主义建设的社会势力之间的矛盾，建立在根本利益对立基础上，因此属于“对抗性矛盾”（需用专政方法解决）；人民内部矛盾一般才是“非对抗性矛盾”。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-28",
    "paperId": "self-test",
    "number": 28,
    "type": "single",
    "stem": "解决人民内部矛盾采用的方法是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "专政"
      },
      {
        "key": "B",
        "text": "民主"
      },
      {
        "key": "C",
        "text": "法律制裁"
      },
      {
        "key": "D",
        "text": "行政命令"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "毛泽东指出，解决敌我矛盾和人民内部矛盾分别采用专政和民主两种不同方法：人民内部矛盾是分清是非的问题，总方针是采用“民主”的方法（讨论、批评、说服教育的方法，教材 P100）。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-29",
    "paperId": "self-test",
    "number": 29,
    "type": "single",
    "stem": "解决政治思想领域人民内部矛盾的方针是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "统筹兼顾、适当安排"
      },
      {
        "key": "B",
        "text": "团结—批评—团结"
      },
      {
        "key": "C",
        "text": "百花齐放、百家争鸣"
      },
      {
        "key": "D",
        "text": "长期共存、互相监督"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "针对不同领域人民内部矛盾有专门方针：政治思想领域实行“团结—批评—团结”；物质利益分配实行“统筹兼顾、适当安排”；科学文化领域实行“百花齐放、百家争鸣”；党际关系实行“长期共存、互相监督”。",
    "chapterId": "ch4",
    "knowledgeIds": [
      17,
      16
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-30",
    "paperId": "self-test",
    "number": 30,
    "type": "single",
    "stem": "\"三个主体、三个补充\"的提出者是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "毛泽东"
      },
      {
        "key": "B",
        "text": "刘少奇"
      },
      {
        "key": "C",
        "text": "陈云"
      },
      {
        "key": "D",
        "text": "邓小平"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "1956 年党的八大上，陈云提出“三个主体、三个补充”的经济体制构想（国家与集体经营为主体、个体经营为补充等），且该理论成果属于毛泽东思想集体智慧的组成部分。",
    "chapterId": "ch4",
    "knowledgeIds": [
      18
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-31",
    "paperId": "self-test",
    "number": 31,
    "type": "single",
    "stem": "邓小平理论首要的基本理论问题是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "建设什么样的党、怎样建设党"
      },
      {
        "key": "B",
        "text": "实现什么样的发展、怎样发展"
      },
      {
        "key": "C",
        "text": "什么是社会主义、怎样建设社会主义"
      },
      {
        "key": "D",
        "text": "如何建设社会主义新农村"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "“什么是社会主义、怎样建设社会主义”是邓小平理论要回答的首要的基本理论问题（教材 P190）；A 项“建设什么样的党”是三个代表创造性回答的问题，B 项“实现什么样的发展”是科学发展观创造性回答的问题。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-32",
    "paperId": "self-test",
    "number": 32,
    "type": "single",
    "stem": "社会主义本质是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "公有制加按劳分配"
      },
      {
        "key": "B",
        "text": "解放生产力，发展生产力，消灭剥削，消除两极分化，最终达到共同富裕"
      },
      {
        "key": "C",
        "text": "计划经济"
      },
      {
        "key": "D",
        "text": "阶级斗争"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "1992 年初邓小平南方谈话（九二南巡）对社会主义本质作出总结性概括：“解放生产力，发展生产力，消灭剥削，消除两极分化，最终达到共同富裕”（教材 P136/P152），同时涵盖生产力与生产关系两个方面。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20,
      23
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-33",
    "paperId": "self-test",
    "number": 33,
    "type": "single",
    "stem": "社会主义初级阶段是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "任何国家进入社会主义都经历的起始阶段"
      },
      {
        "key": "B",
        "text": "特指我国在生产力落后、商品经济不发达条件下建设社会主义必然经历的特定阶段"
      },
      {
        "key": "C",
        "text": "社会主义社会的发达阶段"
      },
      {
        "key": "D",
        "text": "过渡时期"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "社会主义初级阶段不是泛指任何国家进入社会主义都会经历的起始阶段，而是“特指我国”在生产力落后、商品经济不发达条件下建设社会主义必然要经历的特定历史阶段（审题抓住“特指我国”即可秒杀）。",
    "chapterId": "ch6",
    "knowledgeIds": [
      21,
      13
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-34",
    "paperId": "self-test",
    "number": 34,
    "type": "single",
    "stem": "四项基本原则是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "强国之路"
      },
      {
        "key": "B",
        "text": "立国之本"
      },
      {
        "key": "C",
        "text": "执政之源"
      },
      {
        "key": "D",
        "text": "发展之基"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "社会主义初级阶段基本路线固定定位：四项基本原则是“立国之本”（政治基石），改革开放是“强国之路”，以经济建设为中心是“兴国之要”，自力更生、艰苦创业是“根本立足点”。",
    "chapterId": "ch6",
    "knowledgeIds": [
      22
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-35",
    "paperId": "self-test",
    "number": 35,
    "type": "single",
    "stem": "\"发展才是硬道理\"的提出者是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "毛泽东"
      },
      {
        "key": "B",
        "text": "邓小平"
      },
      {
        "key": "C",
        "text": "江泽民"
      },
      {
        "key": "D",
        "text": "胡锦涛"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "区分三位领导人关于发展的著名论断：邓小平提出“发展才是硬道理”；江泽民提出“发展是党执政兴国的第一要务”；胡锦涛/科学发展观提出“第一要义是推动经济社会发展”。",
    "chapterId": "ch6",
    "knowledgeIds": [
      23
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-36",
    "paperId": "self-test",
    "number": 36,
    "type": "single",
    "stem": "改革是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "一个阶级推翻另一个阶级的革命"
      },
      {
        "key": "B",
        "text": "社会主义制度的自我完善和发展"
      },
      {
        "key": "C",
        "text": "否定社会主义制度"
      },
      {
        "key": "D",
        "text": "改变社会性质"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "改革是中国的第二次革命，但不是一个阶级推翻另一个阶级的政治革命，也不是否定社会主义制度，其实质是“社会主义制度的自我完善和发展”。",
    "chapterId": "ch6",
    "knowledgeIds": [
      24
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-37",
    "paperId": "self-test",
    "number": 37,
    "type": "single",
    "stem": "\"一国两制\"的核心是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "两种制度并存"
      },
      {
        "key": "B",
        "text": "高度自治"
      },
      {
        "key": "C",
        "text": "坚持一个中国"
      },
      {
        "key": "D",
        "text": "和平统一"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "坚持“一个中国”原则是“和平统一、一国两制”的核心、前提和基础（教材 P177）；没有一个中国的前提，两制并存与高度自治都无从谈起。",
    "chapterId": "ch6",
    "knowledgeIds": [
      26
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-38",
    "paperId": "self-test",
    "number": 38,
    "type": "single",
    "stem": "科学发展观的核心立场是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "推动经济社会发展"
      },
      {
        "key": "B",
        "text": "以人为本"
      },
      {
        "key": "C",
        "text": "全面协调可持续"
      },
      {
        "key": "D",
        "text": "统筹兼顾"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "牢记科学发展观四句口诀“发人全统”：第一要义是推动经济社会发展（发）、核心立场是以人为本（人）、基本要求是全面协调可持续（全）、根本方法是统筹兼顾（统）。",
    "chapterId": "ch8",
    "knowledgeIds": [
      29
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-39",
    "paperId": "self-test",
    "number": 39,
    "type": "single",
    "stem": "社会和谐是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "社会主义的根本任务"
      },
      {
        "key": "B",
        "text": "中国特色社会主义的本质属性"
      },
      {
        "key": "C",
        "text": "科学发展观的第一要义"
      },
      {
        "key": "D",
        "text": "立国之本"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "胡锦涛明确指出，社会和谐是中国特色社会主义的“本质属性”，构建社会主义和谐社会是科学发展观的重要内容；注意排除 A（根本任务=发展生产力）、C（第一要义=发展）、D（立国之本=四项基本原则）。",
    "chapterId": "ch8",
    "knowledgeIds": [
      30
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-40",
    "paperId": "self-test",
    "number": 40,
    "type": "single",
    "stem": "台湾问题的性质是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "国际关系问题"
      },
      {
        "key": "B",
        "text": "中国内政"
      },
      {
        "key": "C",
        "text": "外交问题"
      },
      {
        "key": "D",
        "text": "联合国事务"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "台湾问题是国内战争遗留下来的问题，本质上属于“中国的内政”，不容任何外国干涉（教材 P178）；注意与香港、澳门问题区分（港澳问题是历史上殖民主义侵略遗留下来的问题）。",
    "chapterId": "ch6",
    "knowledgeIds": [
      26
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-41",
    "paperId": "self-test",
    "number": 41,
    "type": "multi",
    "stem": "马克思主义中国化时代化的理论成果包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "毛泽东思想"
      },
      {
        "key": "B",
        "text": "邓小平理论"
      },
      {
        "key": "C",
        "text": "\"三个代表\"重要思想"
      },
      {
        "key": "D",
        "text": "科学发展观"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "马克思主义中国化时代化的理论成果包括毛泽东思想、邓小平理论、“三个代表”重要思想、科学发展观和习近平新时代中国特色社会主义思想，本题四项均为其中组成部分（注意与“中国特色社会主义理论体系”区分：后者不含毛泽东思想）。",
    "chapterId": "ch8",
    "knowledgeIds": [
      29,
      27
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-42",
    "paperId": "self-test",
    "number": 42,
    "type": "multi",
    "stem": "毛泽东思想活的灵魂包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "实事求是"
      },
      {
        "key": "B",
        "text": "群众路线"
      },
      {
        "key": "C",
        "text": "独立自主"
      },
      {
        "key": "D",
        "text": "改革开放"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "毛泽东思想活的灵魂有三个基本方面：实事求是、群众路线、独立自主（口诀“实群独”，1981 年十一届六中全会概括）。D 项“改革开放”是新时期强国之路，不属于毛泽东思想活的灵魂。",
    "chapterId": "ch1",
    "knowledgeIds": [
      4
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-43",
    "paperId": "self-test",
    "number": 43,
    "type": "multi",
    "stem": "毛泽东思想形成发展的历史条件包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "战争与革命成为时代主题"
      },
      {
        "key": "B",
        "text": "马克思列宁主义的传播"
      },
      {
        "key": "C",
        "text": "中国革命和建设的丰富实践"
      },
      {
        "key": "D",
        "text": "和平与发展成为时代主题"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "毛泽东思想形成发展的历史条件包括：时代背景是“战争与革命成为时代主题”、理论基础是“马克思列宁主义的传播”、实践基础是“中国革命和建设的丰富实践”。D 项“和平与发展”是中特理论体系的时代主题，必须排除。",
    "chapterId": "ch1",
    "knowledgeIds": [
      3
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-44",
    "paperId": "self-test",
    "number": 44,
    "type": "multi",
    "stem": "新民主主义革命的动力包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "无产阶级"
      },
      {
        "key": "B",
        "text": "农民阶级"
      },
      {
        "key": "C",
        "text": "城市小资产阶级"
      },
      {
        "key": "D",
        "text": "民族资产阶级"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "新民主主义革命的四类动力包括无产阶级（最基本动力）、农民阶级（主力军）、城市小资产阶级（可靠同盟者）和民族资产阶级（教材 P47），四项全选（注意：不包含官僚资产阶级）。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-45",
    "paperId": "self-test",
    "number": 45,
    "type": "multi",
    "stem": "新民主主义革命的三大法宝是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "统一战线"
      },
      {
        "key": "B",
        "text": "武装斗争"
      },
      {
        "key": "C",
        "text": "党的建设"
      },
      {
        "key": "D",
        "text": "土地承包"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "1939 年《〈共产党人〉发刊词》明确提出，统一战线、武装斗争、党的建设是中国革命的三大法宝（口诀“统武党”）。D 项“土地承包”是改革开放后家庭联产承包责任制内容，排除。",
    "chapterId": "ch2",
    "knowledgeIds": [
      10
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-46",
    "paperId": "self-test",
    "number": 46,
    "type": "multi",
    "stem": "新民主主义经济纲领包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "没收封建地主阶级的土地归农民所有"
      },
      {
        "key": "B",
        "text": "没收官僚资产阶级的垄断资本归新民主主义国家所有"
      },
      {
        "key": "C",
        "text": "保护民族工商业"
      },
      {
        "key": "D",
        "text": "消灭民族资产阶级"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "新民主主义经济纲领概括为“两没收、一保护”：没收封建地主阶级的土地归农民所有、没收官僚资产阶级的垄断资本归新民主主义国家所有、保护民族工商业（教材 P53）。D 项“消灭民族资产阶级”违背保护民族工商业政策，排除。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-47",
    "paperId": "self-test",
    "number": 47,
    "type": "multi",
    "stem": "党在过渡时期总路线\"一化三改\"中的\"三改\"是指（ ）。",
    "options": [
      {
        "key": "A",
        "text": "农业"
      },
      {
        "key": "B",
        "text": "手工业"
      },
      {
        "key": "C",
        "text": "资本主义工商业"
      },
      {
        "key": "D",
        "text": "服务业"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "过渡时期总路线“一化三改”中，“一化”是社会主义工业化，“三改”指对个体农业、手工业和资本主义工商业的社会主义改造（教材 P72），不包含 D 项“服务业”。",
    "chapterId": "ch3",
    "knowledgeIds": [
      12,
      14
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-48",
    "paperId": "self-test",
    "number": 48,
    "type": "multi",
    "stem": "正确处理人民内部矛盾的具体方针包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "政治思想领域实行\"团结—批评—团结\""
      },
      {
        "key": "B",
        "text": "物质利益分配方面实行统筹兼顾、适当安排"
      },
      {
        "key": "C",
        "text": "科学文化领域实行\"百花齐放、百家争鸣\""
      },
      {
        "key": "D",
        "text": "党际关系实行\"长期共存、互相监督\""
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "毛泽东在《关于正确处理人民内部矛盾的问题》（教材 P100）中针对各领域提出具体方针：政治思想领域“团结—批评—团结”、物质利益分配“统筹兼顾、适当安排”、科学文化领域“百花齐放、百家争鸣”、党际关系“长期共存、互相监督”，四项全对。",
    "chapterId": "ch4",
    "knowledgeIds": [
      17,
      29
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-49",
    "paperId": "self-test",
    "number": 49,
    "type": "multi",
    "stem": "中国特色社会主义理论体系包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "毛泽东思想"
      },
      {
        "key": "B",
        "text": "邓小平理论"
      },
      {
        "key": "C",
        "text": "\"三个代表\"重要思想"
      },
      {
        "key": "D",
        "text": "科学发展观"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "中国特色社会主义理论体系从邓小平理论开篇，包括邓小平理论、“三个代表”重要思想、科学发展观（以及新时代的习近平新时代中国特色社会主义思想），绝对不包含 A 项“毛泽东思想”！",
    "chapterId": "ch8",
    "knowledgeIds": [
      29,
      27
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-50",
    "paperId": "self-test",
    "number": 50,
    "type": "multi",
    "stem": "科学发展观的科学内涵包括（ ）。",
    "options": [
      {
        "key": "A",
        "text": "第一要义是推动经济社会发展"
      },
      {
        "key": "B",
        "text": "核心立场是以人为本"
      },
      {
        "key": "C",
        "text": "基本要求是全面协调可持续"
      },
      {
        "key": "D",
        "text": "根本方法是统筹兼顾"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "科学发展观的四项科学内涵（口诀“发人全统”）：第一要义是推动经济社会发展、核心立场是以人为本、基本要求是全面协调可持续、根本方法是统筹兼顾，四项配对完全准确，全选。",
    "chapterId": "ch8",
    "knowledgeIds": [
      29
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-51",
    "paperId": "self-test",
    "number": 51,
    "type": "judge",
    "stem": "1938 年毛泽东在党的六届六中全会上首次提出\"马克思主义中国化\"命题。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。1938 年毛泽东在党的六届六中全会上作《论新阶段》报告，标志着“马克思主义的中国化”这一命题正式提出（教材 P2–3；注意与 1945 年七大确立指导思想区分）。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-52",
    "paperId": "self-test",
    "number": 52,
    "type": "judge",
    "stem": "中国特色社会主义理论体系包括毛泽东思想。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在把毛泽东思想算进了中国特色社会主义理论体系。中国特色社会主义理论体系从邓小平理论开篇，包含邓小平理论、“三个代表”重要思想、科学发展观和习近平新时代中国特色社会主义思想，不包含毛泽东思想。",
    "chapterId": "intro",
    "knowledgeIds": [
      2
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-53",
    "paperId": "self-test",
    "number": 53,
    "type": "judge",
    "stem": "毛泽东思想形成的时代主题是和平与发展。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在时代主题张冠李戴。毛泽东思想形成时期（19 世纪末 20 世纪初）的时代主题是“战争与革命”；“和平与发展”是 20 世纪 70 年代以后邓小平理论及中特理论体系的时代主题。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-54",
    "paperId": "self-test",
    "number": 54,
    "type": "judge",
    "stem": "实事求是是毛泽东思想的精髓。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。实事求是是毛泽东思想的基本点和精髓（教材 P27）；同时记住对比：邓小平理论的精髓是“解放思想、实事求是”。",
    "chapterId": "ch1",
    "knowledgeIds": [
      4
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-55",
    "paperId": "self-test",
    "number": 55,
    "type": "judge",
    "stem": "群众路线是党的生命线和根本工作路线。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。群众路线（一切为了群众，一切依靠群众，从群众中来，到群众中去）是党的生命线和根本工作路线，也是毛泽东思想活的灵魂的三个基本方面之一。",
    "chapterId": "ch1",
    "knowledgeIds": [
      4
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-56",
    "paperId": "self-test",
    "number": 56,
    "type": "judge",
    "stem": "认清中国国情是解决中国革命问题的基本前提。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。认清中国国情，是解决中国革命问题的基本前提，也是认清一切革命问题的基本依据（高频固定限定词对应）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      5
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-57",
    "paperId": "self-test",
    "number": 57,
    "type": "judge",
    "stem": "近代中国最基本的国情是半殖民地半封建社会。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。1840 年鸦片战争后，由于西方列强的入侵和封建统治的腐败，中国逐步成为半殖民地半封建社会，这是近代中国最基本的国情（教材 P1、P40）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      5
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-58",
    "paperId": "self-test",
    "number": 58,
    "type": "judge",
    "stem": "新民主主义革命是无产阶级社会主义革命。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在混淆了革命的性质与前途。新民主主义革命的性质是新式的、特殊的“资产阶级民主主义革命”，而不是无产阶级社会主义革命（它的前途才是社会主义，教材 P50–51）。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-59",
    "paperId": "self-test",
    "number": 59,
    "type": "judge",
    "stem": "新民主主义革命的前途是资本主义。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在把新民主主义革命的前途说成了资本主义。由于中国革命由无产阶级领导且属于世界无产阶级社会主义革命的一部分，新民主主义革命的前途是“社会主义”，而不是资本主义（教材 P51）。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-60",
    "paperId": "self-test",
    "number": 60,
    "type": "judge",
    "stem": "无产阶级领导权是区分新旧民主革命的根本标志。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。区别新旧两种不同范畴民主主义革命的根本标志，就是革命的领导权掌握在无产阶级手中还是掌握在资产阶级手中（教材 P49）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-61",
    "paperId": "self-test",
    "number": 61,
    "type": "judge",
    "stem": "农民是中国革命最基本的动力。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在主体偷换。中国革命“最基本的动力”是无产阶级（也是领导力量）；农民阶级是中国革命的“主力军”，农民问题是中国革命的基本问题，切勿把“最基本的动力”和“主力军”互换！",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-62",
    "paperId": "self-test",
    "number": 62,
    "type": "judge",
    "stem": "无产阶级是中国革命的主力军。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在主体对调。中国革命的“主力军”是农民阶级（旧中国农民占人口绝大多数）；无产阶级则是中国革命“最基本的动力”和领导力量。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-63",
    "paperId": "self-test",
    "number": 63,
    "type": "judge",
    "stem": "分清敌友是革命的首要问题。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。毛泽东在《中国社会各阶级的分析》中明确指出：“谁是我们的敌人？谁是我们的朋友？这个问题是革命的首要问题”（教材 P45，即分清敌友是革命的首要问题）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      6
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-64",
    "paperId": "self-test",
    "number": 64,
    "type": "judge",
    "stem": "新民主主义革命的实质是党领导下的农民革命。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。教材 P50 原文明确指出，中国的新民主主义革命实质上就是无产阶级（党）领导下的农民革命，武装斗争实质上也是以农民为主体的革命战争。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-65",
    "paperId": "self-test",
    "number": 65,
    "type": "judge",
    "stem": "城市小资产阶级是无产阶级的可靠同盟者。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。城市小资产阶级（知识分子、小商人、手工业者、自由职业者）受三座大山压迫，是无产阶级的可靠同盟者，也是新民主主义革命的四类动力之一。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-66",
    "paperId": "self-test",
    "number": 66,
    "type": "judge",
    "stem": "新民主主义文化是民族的、科学的、大众的文化。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。教材 P54 原文：新民主主义文化是无产阶级领导的人民大众的反帝反封建的文化，即民族的、科学的、大众的文化（考题常加“革命的/传统的”作干扰）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-67",
    "paperId": "self-test",
    "number": 67,
    "type": "judge",
    "stem": "没收官僚资本只具有新民主主义革命性质。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在“只具有”三字。没收官僚资产阶级的垄断资本归新民主主义国家所有，同时包含“新民主主义革命和社会主义革命的双重性质”（教材 P54），既反帝反封建，又直接建立起社会主义性质的国营经济。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-68",
    "paperId": "self-test",
    "number": 68,
    "type": "judge",
    "stem": "三大法宝是统一战线、武装斗争、党的建设。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。1939 年《〈共产党人〉发刊词》总结中国革命的三大法宝就是统一战线、武装斗争、党的建设（教材 P20–21；切勿混入属于“活的灵魂”的实事求是）。",
    "chapterId": "ch2",
    "knowledgeIds": [
      10
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-69",
    "paperId": "self-test",
    "number": 69,
    "type": "judge",
    "stem": "新民主主义社会是一个独立的社会形态。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在“独立的社会形态”。新民主主义社会不是一个独立的社会形态，而是由新民主主义向社会主义转变的“过渡性社会形态”（1949–1956，教材 P67）。",
    "chapterId": "ch3",
    "knowledgeIds": [
      11
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-70",
    "paperId": "self-test",
    "number": 70,
    "type": "judge",
    "stem": "\"一化三改\"中\"一化\"是主体，\"三改\"是两翼。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。过渡时期总路线“一化三改”比喻为鸟的主体和两翼，其中“一化”（社会主义工业化）是主体，“三改”（三大改造）是两翼，二者同时并举（教材 P72）。",
    "chapterId": "ch3",
    "knowledgeIds": [
      12
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-71",
    "paperId": "self-test",
    "number": 71,
    "type": "judge",
    "stem": "农业社会主义改造经历互助组、初级社、高级社三个阶段。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。农业社会主义改造由低级到高级依次经历三个阶段：互助组（社会主义萌芽）→ 初级农业生产合作社（半社会主义）→ 高级农业生产合作社（完全社会主义）。",
    "chapterId": "ch3",
    "knowledgeIds": [
      13
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-72",
    "paperId": "self-test",
    "number": 72,
    "type": "judge",
    "stem": "对资本主义工商业采取和平赎买的方法。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。对资本主义工商业采取“和平赎买”的方法改造（教材 P80）；注意仅限于资本主义工商业，农业和手工业采用的是自愿互利原则与合作化道路。",
    "chapterId": "ch3",
    "knowledgeIds": [
      14
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-73",
    "paperId": "self-test",
    "number": 73,
    "type": "judge",
    "stem": "和平赎买就是国家一次性支付巨额补偿金。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在曲解了赎买方式。教材 P80 明确指出：赎买的具体方式“不是由国家支付一笔巨额补偿资金”，而是让资本家在一定年限内从企业经营所得中获取一部分利润（如“四马分肥”与“定股定息”）。",
    "chapterId": "ch3",
    "knowledgeIds": [
      14
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-74",
    "paperId": "self-test",
    "number": 74,
    "type": "judge",
    "stem": "\"四马分肥\"中资方红利大体占四分之一。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。在初级国家资本主义和个别企业公私合营阶段，企业利润按国家所得税、企业公积金、工人福利费、资方红利四方面分配，即“四马分肥”，其中资方红利大体占 1/4（教材 P82）。",
    "chapterId": "ch3",
    "knowledgeIds": [
      14
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-75",
    "paperId": "self-test",
    "number": 75,
    "type": "judge",
    "stem": "《论十大关系》标志党探索中国社会主义建设道路的良好开端。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。1956 年 4 月毛泽东作《论十大关系》报告，初步总结了我国社会主义建设的经验，确立了“调动一切积极因素为社会主义事业服务”的基本方针，标志着党探索中国社会主义建设道路的良好开端。",
    "chapterId": "ch4",
    "knowledgeIds": [
      15
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-76",
    "paperId": "self-test",
    "number": 76,
    "type": "judge",
    "stem": "敌我矛盾是非对抗性矛盾。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在性质说反了。敌我矛盾建立在根本利益对立基础上，属于“对抗性矛盾”（需用专政方法解决）；一般而言，人民内部矛盾和社会主义社会基本矛盾才是“非对抗性矛盾”（教材 P98–99）。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-77",
    "paperId": "self-test",
    "number": 77,
    "type": "judge",
    "stem": "工人阶级同民族资产阶级的矛盾属于人民内部矛盾。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。教材 P99 原文：在我国，由于民族资产阶级具有两面性且与党长期保持统一战线关系，工人阶级同民族资产阶级的矛盾属于人民内部矛盾，可以用和平、民主的方法解决。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-78",
    "paperId": "self-test",
    "number": 78,
    "type": "judge",
    "stem": "解决敌我矛盾采用专政方法，解决人民内部矛盾采用民主方法。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。教材 P100 原文：敌我矛盾是分清敌我的问题，必须用专政的方法解决；人民内部矛盾是分清是非的问题，总方针是用民主的方法（讨论、批评、说服教育）解决。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-79",
    "paperId": "self-test",
    "number": 79,
    "type": "judge",
    "stem": "科学文化领域实行\"长期共存、互相监督\"的方针。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在领域与方针张冠李戴。科学文化领域的人民内部矛盾实行的是“百花齐放、百家争鸣”（双百方针）；“长期共存、互相监督”是处理中国共产党和民主党派矛盾的方针（教材 P100）。",
    "chapterId": "ch4",
    "knowledgeIds": [
      17
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-80",
    "paperId": "self-test",
    "number": 80,
    "type": "judge",
    "stem": "\"三个主体、三个补充\"是陈云提出的。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。1956 年党的八大上，陈云提出“三个主体、三个补充”构想（国家与集体经营/计划生产/国家市场为主体，个体经营/自由生产/国家领导的自由市场为补充），归属于毛泽东思想科学体系。",
    "chapterId": "ch4",
    "knowledgeIds": [
      18
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-81",
    "paperId": "self-test",
    "number": 81,
    "type": "judge",
    "stem": "邓小平理论首要的基本问题是什么是社会主义、怎样建设社会主义。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。“什么是社会主义、怎样建设社会主义”是邓小平理论要回答的首要的基本的理论问题（教材 P150、P190）。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20,
      7
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-82",
    "paperId": "self-test",
    "number": 82,
    "type": "judge",
    "stem": "社会主义本质是解放和发展生产力，消灭剥削，消除两极分化，最终达到共同富裕。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。1992 年初邓小平南方谈话科学概括了社会主义的本质：解放生产力，发展生产力，消灭剥削，消除两极分化，最终达到共同富裕（教材 P136、P152）。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20,
      23
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-83",
    "paperId": "self-test",
    "number": 83,
    "type": "judge",
    "stem": "改革中始终坚持的两条根本原则是公有制为主体和共同富裕。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。教材 P153 引述邓小平原文：“在改革中，我们始终坚持两条根本原则，一是以社会主义公有制经济为主体，一是共同富裕。”",
    "chapterId": "ch6",
    "knowledgeIds": [
      20
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-84",
    "paperId": "self-test",
    "number": 84,
    "type": "judge",
    "stem": "社会主义初级阶段泛指任何国家进入社会主义都会经历的起始阶段。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在“泛指任何国家”。社会主义初级阶段不是泛指任何国家进入社会主义都会经历的起始阶段，而是“特指我国”在生产力落后、商品经济不发达条件下建设社会主义必然要经历的特定历史阶段。",
    "chapterId": "ch6",
    "knowledgeIds": [
      21,
      13
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-85",
    "paperId": "self-test",
    "number": 85,
    "type": "judge",
    "stem": "四项基本原则是立国之本，改革开放是强国之路。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。党在社会主义初级阶段基本路线明确规定：以经济建设为中心是兴国之要，四项基本原则是立国之本，改革开放是强国之路（教材 P160–161）。",
    "chapterId": "ch6",
    "knowledgeIds": [
      22
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-86",
    "paperId": "self-test",
    "number": 86,
    "type": "judge",
    "stem": "改革是社会主义制度的自我完善和发展。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。改革不是改变社会主义基本制度，而是社会主义制度的自我完善和发展，是中国的第二次革命。",
    "chapterId": "ch6",
    "knowledgeIds": [
      24
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-87",
    "paperId": "self-test",
    "number": 87,
    "type": "judge",
    "stem": "台湾问题是国际关系问题。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "F"
    ],
    "explanation": "错误！错在定性错误。台湾问题是国内战争遗留下来的问题，本质上属于“中国的内政”，不容许任何外国干涉，绝不是国际关系问题（教材 P178；港澳问题才是历史上殖民主义侵略遗留问题）。",
    "chapterId": "ch6",
    "knowledgeIds": [
      26
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-88",
    "paperId": "self-test",
    "number": 88,
    "type": "judge",
    "stem": "\"三个代表\"重要思想的核心观点是代表先进生产力、先进文化、最广大人民根本利益。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。“三个代表”重要思想的核心观点即始终代表中国先进生产力的发展要求、始终代表中国先进文化的前进方向、始终代表中国最广大人民的根本利益（教材 P191/194/198）。",
    "chapterId": "ch7",
    "knowledgeIds": [
      27
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-89",
    "paperId": "self-test",
    "number": 89,
    "type": "judge",
    "stem": "科学发展观的根本方法是统筹兼顾。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。科学发展观四句科学内涵口诀“发人全统”：第一要义是推动经济社会发展，核心立场是以人为本，基本要求是全面协调可持续，根本方法是统筹兼顾（教材 P261）。",
    "chapterId": "ch8",
    "knowledgeIds": [
      29
    ],
    "sourceLabel": "背诵方案全真自测卷"
  },
  {
    "id": "self-90",
    "paperId": "self-test",
    "number": 90,
    "type": "judge",
    "stem": "社会和谐是中国特色社会主义的本质属性。（ ）",
    "options": [
      {
        "key": "T",
        "text": "正确（√）"
      },
      {
        "key": "F",
        "text": "错误（×）"
      }
    ],
    "answer": [
      "T"
    ],
    "explanation": "正确。胡锦涛明确指出，社会和谐是中国特色社会主义的本质属性，构建社会主义和谐社会是科学发展观的重要内容。",
    "chapterId": "ch8",
    "knowledgeIds": [
      30
    ],
    "sourceLabel": "背诵方案全真自测卷"
  }
],
};
