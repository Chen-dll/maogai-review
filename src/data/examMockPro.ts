import { ExamPaper } from '../types/exam';

export const examMockPro: ExamPaper = {
  id: 'mock-pro',
  title: '毛概期末模拟卷（原版精析）',
  subtitle: '单选40 + 多选10 + 判断40 · 满分100分',
  description: '完整收录《毛概期末模拟卷》全部 90 道原题与官方逐题解析，精准对应 30 个核心考点，重点训练易混淆限定词与命题陷阱。',
  badge: '官方精析',
  durationMinutes: 90,
  questions: [
  {
    "id": "mock-01",
    "paperId": "mock-pro",
    "number": 1,
    "type": "single",
    "stem": "题干明确限定在党的十七大提出“中国特色社会主义理论体系”概念时。属于当时列举的理论成果的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "习近平新时代中国特色社会主义思想"
      },
      {
        "key": "B",
        "text": "马克思列宁主义"
      },
      {
        "key": "C",
        "text": "科学发展观"
      },
      {
        "key": "D",
        "text": "毛泽东思想"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "十七大提出这一概念时列出邓小平理论、“三个代表”重要思想和科学发展观等成果。题干限定了时点。",
    "chapterId": "intro",
    "knowledgeIds": [
      2
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-02",
    "paperId": "mock-pro",
    "number": 2,
    "type": "single",
    "stem": "中国共产党领导人民进行革命和建设的成功实践，在毛泽东思想形成发展中提供的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "理论基础"
      },
      {
        "key": "B",
        "text": "时代背景"
      },
      {
        "key": "C",
        "text": "传播途径"
      },
      {
        "key": "D",
        "text": "实践基础"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "革命和建设的成功实践提供实践基础。马克思列宁主义提供理论基础，战争与革命构成时代背景。",
    "chapterId": "ch1",
    "knowledgeIds": [
      3
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-03",
    "paperId": "mock-pro",
    "number": 3,
    "type": "single",
    "stem": "某题把“革命的主力军”“可靠同盟者”“最基本的动力”分别用在不同阶级上。其中“革命的主力军”应当对应（　）。",
    "options": [
      {
        "key": "A",
        "text": "民族资产阶级"
      },
      {
        "key": "B",
        "text": "无产阶级"
      },
      {
        "key": "C",
        "text": "农民阶级"
      },
      {
        "key": "D",
        "text": "城市小资产阶级"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "农民阶级是主力军。无产阶级是最基本的动力和领导力量，城市小资产阶级是可靠同盟者。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-04",
    "paperId": "mock-pro",
    "number": 4,
    "type": "single",
    "stem": "用“一体两翼”比喻党在过渡时期总路线时，居于主体地位的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "农业的社会主义改造"
      },
      {
        "key": "B",
        "text": "资本主义工商业的社会主义改造"
      },
      {
        "key": "C",
        "text": "社会主义工业化"
      },
      {
        "key": "D",
        "text": "手工业的社会主义改造"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "“一化”即社会主义工业化，是主体。对个体农业、手工业和资本主义工商业的三项改造是两翼。",
    "chapterId": "ch3",
    "knowledgeIds": [
      12
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-05",
    "paperId": "mock-pro",
    "number": 5,
    "type": "single",
    "stem": "按毛泽东关于两类不同性质社会矛盾的论述，处理人民内部矛盾的一般方法是（　）。",
    "options": [
      {
        "key": "A",
        "text": "经济制裁的方法"
      },
      {
        "key": "B",
        "text": "民主的方法"
      },
      {
        "key": "C",
        "text": "专政的方法"
      },
      {
        "key": "D",
        "text": "军事管制的方法"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "两类矛盾的主要方法分别是人民内部矛盾用民主、敌我矛盾用专政。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-06",
    "paperId": "mock-pro",
    "number": 6,
    "type": "single",
    "stem": "邓小平理论首要的基本理论问题是（　）。",
    "options": [
      {
        "key": "A",
        "text": "推进什么样的统一、怎样推进统一"
      },
      {
        "key": "B",
        "text": "实现什么样的发展、怎样发展"
      },
      {
        "key": "C",
        "text": "建设什么样的党、怎样建设党"
      },
      {
        "key": "D",
        "text": "什么是社会主义、怎样建设社会主义"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "邓小平理论首先回答怎样认识和建设社会主义。党的建设和发展的两组问法分别对应“三个代表”重要思想与科学发展观。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-07",
    "paperId": "mock-pro",
    "number": 7,
    "type": "single",
    "stem": "贯彻“三个代表”重要思想，其“本质”对应（　）。",
    "options": [
      {
        "key": "A",
        "text": "坚持统筹兼顾"
      },
      {
        "key": "B",
        "text": "坚持党的先进性"
      },
      {
        "key": "C",
        "text": "坚持执政为民"
      },
      {
        "key": "D",
        "text": "坚持与时俱进"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "本质在坚持执政为民，关键在坚持与时俱进，核心在坚持党的先进性。“统筹兼顾”是科学发展观的根本方法。",
    "chapterId": "ch7",
    "knowledgeIds": [
      27
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-08",
    "paperId": "mock-pro",
    "number": 8,
    "type": "single",
    "stem": "“第一要义、核心立场、基本要求、根本方法”是科学发展观的四项定位。其中“基本要求”对应（　）。",
    "options": [
      {
        "key": "A",
        "text": "统筹兼顾"
      },
      {
        "key": "B",
        "text": "全面协调可持续"
      },
      {
        "key": "C",
        "text": "推动经济社会发展"
      },
      {
        "key": "D",
        "text": "以人为本"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "全面协调可持续是基本要求。其余三项依次对应第一要义、根本方法和核心立场。",
    "chapterId": "ch8",
    "knowledgeIds": [
      29
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-09",
    "paperId": "mock-pro",
    "number": 9,
    "type": "single",
    "stem": "在革命对象有相似之处的情况下，区分新旧两种民主主义革命的根本标志是（　）。",
    "options": [
      {
        "key": "A",
        "text": "革命是否发生在农村"
      },
      {
        "key": "B",
        "text": "是否反对封建主义"
      },
      {
        "key": "C",
        "text": "是否提出经济纲领"
      },
      {
        "key": "D",
        "text": "领导权掌握在哪个阶级手中"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "旧民主主义革命由资产阶级领导，新民主主义革命由无产阶级领导。根本标志在于革命领导权的阶级归属。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-10",
    "paperId": "mock-pro",
    "number": 10,
    "type": "single",
    "stem": "把毛泽东正式提出“马克思主义的中国化”命题的时间、会议、报告连起来，正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "1938 年，党的七大，《论新阶段》"
      },
      {
        "key": "B",
        "text": "1945 年，六届六中全会，《论新阶段》"
      },
      {
        "key": "C",
        "text": "1938 年，六届六中全会，《论新阶段》"
      },
      {
        "key": "D",
        "text": "1945 年，党的七大，《关于修改党章的报告》"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "1938 年毛泽东在六届六中全会作《论新阶段》报告。1945 年党的七大由刘少奇进一步阐述马克思主义中国化。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-11",
    "paperId": "mock-pro",
    "number": 11,
    "type": "single",
    "stem": "“把党的正确主张变为群众的自觉行动”直接对应毛泽东思想活的灵魂中的（　）。",
    "options": [
      {
        "key": "A",
        "text": "实事求是"
      },
      {
        "key": "B",
        "text": "独立自主"
      },
      {
        "key": "C",
        "text": "统一战线"
      },
      {
        "key": "D",
        "text": "群众路线"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "群众路线的固定表述包括一切为了群众、一切依靠群众、从群众中来、到群众中去，以及把党的正确主张变为群众的自觉行动。",
    "chapterId": "ch1",
    "knowledgeIds": [
      4
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-12",
    "paperId": "mock-pro",
    "number": 12,
    "type": "single",
    "stem": "题干询问“中国革命的中心问题”。应该选（　）。",
    "options": [
      {
        "key": "A",
        "text": "分清敌友"
      },
      {
        "key": "B",
        "text": "无产阶级领导权"
      },
      {
        "key": "C",
        "text": "农民问题"
      },
      {
        "key": "D",
        "text": "判断革命对象中谁最主要"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "中心问题对应无产阶级领导权，同时也是新民主主义革命理论的核心问题。分清敌友是首要问题，农民问题是基本问题。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-13",
    "paperId": "mock-pro",
    "number": 13,
    "type": "single",
    "stem": "一处农业合作组织实行土地入股、耕畜农具作价入社，并由合作社统一经营。这个阶段的性质是（　）。",
    "options": [
      {
        "key": "A",
        "text": "半社会主义性质"
      },
      {
        "key": "B",
        "text": "社会主义萌芽性质"
      },
      {
        "key": "C",
        "text": "资本主义性质"
      },
      {
        "key": "D",
        "text": "社会主义性质"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "这些做法对应初级农业生产合作社，性质为半社会主义。互助组对应社会主义萌芽，高级社对应社会主义。",
    "chapterId": "ch3",
    "knowledgeIds": [
      13
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-14",
    "paperId": "mock-pro",
    "number": 14,
    "type": "single",
    "stem": "陈云提出的“三个主体、三个补充”中，在工农业生产方面，居于主体地位的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "个体经营"
      },
      {
        "key": "B",
        "text": "国家市场"
      },
      {
        "key": "C",
        "text": "自由生产"
      },
      {
        "key": "D",
        "text": "计划生产"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "工农业生产维度以计划生产为主体。个体经营属于工商业经营维度，国家市场属于统一市场维度。",
    "chapterId": "ch4",
    "knowledgeIds": [
      18
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-15",
    "paperId": "mock-pro",
    "number": 15,
    "type": "single",
    "stem": "党在社会主义初级阶段的基本路线中，被称为“立国之本”的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "四项基本原则"
      },
      {
        "key": "B",
        "text": "改革开放"
      },
      {
        "key": "C",
        "text": "以经济建设为中心"
      },
      {
        "key": "D",
        "text": "自力更生、艰苦创业"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "四项基本原则是立国之本。改革开放是强国之路，经济建设是中心，自力更生和艰苦创业是根本立足点。",
    "chapterId": "ch6",
    "knowledgeIds": [
      22
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-16",
    "paperId": "mock-pro",
    "number": 16,
    "type": "single",
    "stem": "新民主主义的政治纲领中，实行民主集中制的人民代表大会制度回答的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "哪些阶级联合掌握国家政权"
      },
      {
        "key": "B",
        "text": "该没收谁的垄断资本"
      },
      {
        "key": "C",
        "text": "国家政权采取什么组织形式"
      },
      {
        "key": "D",
        "text": "由哪个阶级领导革命"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "人民代表大会制度是政体，回答国家政权的组织形式。参与联合专政的阶级及其领导基础属于国体层面。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-17",
    "paperId": "mock-pro",
    "number": 17,
    "type": "single",
    "stem": "“改革是动力，发展是目的，稳定是前提”中，与另外两项相比，稳定的定位是（　）。",
    "options": [
      {
        "key": "A",
        "text": "目的"
      },
      {
        "key": "B",
        "text": "根本任务"
      },
      {
        "key": "C",
        "text": "动力"
      },
      {
        "key": "D",
        "text": "前提"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "这一组搭配须按三者的作用记忆，即改革提供动力、发展指向目的、稳定构成前提。",
    "chapterId": "ch7",
    "knowledgeIds": [
      28
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-18",
    "paperId": "mock-pro",
    "number": 18,
    "type": "single",
    "stem": "以下哪一项属于党面临的“四大考验”？（　）",
    "options": [
      {
        "key": "A",
        "text": "消极腐败危险"
      },
      {
        "key": "B",
        "text": "能力不足危险"
      },
      {
        "key": "C",
        "text": "脱离群众危险"
      },
      {
        "key": "D",
        "text": "外部环境考验"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "外部环境与执政、改革开放、市场经济并列为四大考验。其余选项均属于四种危险。",
    "chapterId": "ch8",
    "knowledgeIds": [
      30
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-19",
    "paperId": "mock-pro",
    "number": 19,
    "type": "single",
    "stem": "新民主主义经济纲领中，哪一项同时具有新民主主义革命和社会主义革命的双重性质？（　）",
    "options": [
      {
        "key": "A",
        "text": "没收封建地主土地归农民所有"
      },
      {
        "key": "B",
        "text": "没收官僚资本归新民主主义国家所有"
      },
      {
        "key": "C",
        "text": "保护民族工商业"
      },
      {
        "key": "D",
        "text": "统一管理公私合营企业"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "没收官僚资本打击了新民主主义革命的对象，并将其转为国家所有，具有双重性质。没收地主土地主要对应土地革命。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-20",
    "paperId": "mock-pro",
    "number": 20,
    "type": "single",
    "stem": "“党的组织掌握两个基本武器”中的两个基本武器指（　）。",
    "options": [
      {
        "key": "A",
        "text": "土地革命和群众路线"
      },
      {
        "key": "B",
        "text": "党的建设和武装斗争"
      },
      {
        "key": "C",
        "text": "群众路线和独立自主"
      },
      {
        "key": "D",
        "text": "统一战线和武装斗争"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "统一战线和武装斗争是战胜敌人的两个基本武器，党的组织掌握这些武器。党的建设与二者并列为三大法宝。",
    "chapterId": "ch2",
    "knowledgeIds": [
      10
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-21",
    "paperId": "mock-pro",
    "number": 21,
    "type": "single",
    "stem": "资本主义工商业社会主义改造进入全行业公私合营阶段后，对私股实行的办法是（　）。",
    "options": [
      {
        "key": "A",
        "text": "按照劳动力入股"
      },
      {
        "key": "B",
        "text": "把全部利润归资方"
      },
      {
        "key": "C",
        "text": "定股定息"
      },
      {
        "key": "D",
        "text": "用土地报酬补偿资方"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "全行业公私合营后核定私股并支付定息。“四马分肥”是此前阶段的利润分配方式。",
    "chapterId": "ch3",
    "knowledgeIds": [
      14
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-22",
    "paperId": "mock-pro",
    "number": 22,
    "type": "single",
    "stem": "针对物质利益分配中的人民内部矛盾，需要兼顾国家、集体和个人，适用的方针是（　）。",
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
      "A"
    ],
    "explanation": "物质利益分配强调统筹兼顾、适当安排。其余三项分别对应政治思想、科学文化及共产党与民主党派关系。",
    "chapterId": "ch4",
    "knowledgeIds": [
      17
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-23",
    "paperId": "mock-pro",
    "number": 23,
    "type": "single",
    "stem": "“市场经济作为资源配置手段，可以与不同社会制度相结合。”这句话主要说明市场经济（　）。",
    "options": [
      {
        "key": "A",
        "text": "可以单独决定社会制度的性质"
      },
      {
        "key": "B",
        "text": "和计划调节在任何情况下都相互排斥"
      },
      {
        "key": "C",
        "text": "作为手段本身不具有固定的制度属性"
      },
      {
        "key": "D",
        "text": "总是与同样的所有制结构结合"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "市场经济作为资源配置手段可以和不同制度结合。判断社会制度不能只看市场或计划的比重。",
    "chapterId": "ch6",
    "knowledgeIds": [
      25
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-24",
    "paperId": "mock-pro",
    "number": 24,
    "type": "single",
    "stem": "根据“一国两制”的构想，作为发展两岸关系和实现和平统一基础的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "两种制度并存"
      },
      {
        "key": "B",
        "text": "确立社会主义市场经济"
      },
      {
        "key": "C",
        "text": "实行高度自治"
      },
      {
        "key": "D",
        "text": "坚持一个中国"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "坚持一个中国是和平统一、“一国两制”的核心，也是发展两岸关系和实现和平统一的基础。",
    "chapterId": "ch6",
    "knowledgeIds": [
      26
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-25",
    "paperId": "mock-pro",
    "number": 25,
    "type": "single",
    "stem": "“以人为本”在科学发展观中的定位是（　）。",
    "options": [
      {
        "key": "A",
        "text": "第一要义"
      },
      {
        "key": "B",
        "text": "根本方法"
      },
      {
        "key": "C",
        "text": "核心立场"
      },
      {
        "key": "D",
        "text": "基本要求"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "以人为本回答从什么立场推进发展，其固定定位是核心立场。“根本方法”对应统筹兼顾。",
    "chapterId": "ch8",
    "knowledgeIds": [
      29
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-26",
    "paperId": "mock-pro",
    "number": 26,
    "type": "single",
    "stem": "毛泽东在《在晋绥干部会议上的讲话》中完整概括新民主主义革命总路线，其中“人民大众的”直接回答的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "革命依靠谁"
      },
      {
        "key": "B",
        "text": "革命由谁领导"
      },
      {
        "key": "C",
        "text": "革命的直接任务完成后向哪里发展"
      },
      {
        "key": "D",
        "text": "革命针对谁"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "“人民大众的”说明革命的动力和群众基础。“无产阶级领导的”和“反对帝国主义、封建主义和官僚资本主义”分别回答领导力量和革命对象。",
    "chapterId": "ch2",
    "knowledgeIds": [
      6
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-27",
    "paperId": "mock-pro",
    "number": 27,
    "type": "single",
    "stem": "把民主主义革命和社会主义革命比作一篇文章的上下篇。其中，民主主义革命是社会主义革命的（　）。",
    "options": [
      {
        "key": "A",
        "text": "必要准备"
      },
      {
        "key": "B",
        "text": "完成标志"
      },
      {
        "key": "C",
        "text": "最终结果"
      },
      {
        "key": "D",
        "text": "必然趋势"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "民主主义革命是社会主义革命的必要准备，社会主义革命是民主主义革命的必然趋势。两者的方向容易互换。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-28",
    "paperId": "mock-pro",
    "number": 28,
    "type": "single",
    "stem": "用“一脉相承、与时俱进”概括毛泽东思想与中国特色社会主义理论体系的关系时，下列说明正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "毛泽东思想的发展以中国特色社会主义理论体系为前提"
      },
      {
        "key": "B",
        "text": "两者是同一个历史阶段的理论成果"
      },
      {
        "key": "C",
        "text": "两者都形成于改革开放时期"
      },
      {
        "key": "D",
        "text": "毛泽东思想所体现的立场、观点和方法为后者提供基本遵循"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "毛泽东思想提供基本遵循，中国特色社会主义理论体系在新的历史条件下丰富和发展了毛泽东思想。",
    "chapterId": "intro",
    "knowledgeIds": [
      2
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-29",
    "paperId": "mock-pro",
    "number": 29,
    "type": "single",
    "stem": "从中华人民共和国成立到社会主义改造基本完成，我国社会的性质是（　）。",
    "options": [
      {
        "key": "A",
        "text": "社会主义初级阶段的发达时期"
      },
      {
        "key": "B",
        "text": "过渡性的新民主主义社会"
      },
      {
        "key": "C",
        "text": "完整的资本主义社会"
      },
      {
        "key": "D",
        "text": "成熟的社会主义社会"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "1949 年至 1956 年底是从新民主主义向社会主义转变的过渡时期，社会性质为新民主主义社会。",
    "chapterId": "ch3",
    "knowledgeIds": [
      11
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-30",
    "paperId": "mock-pro",
    "number": 30,
    "type": "single",
    "stem": "1956 年毛泽东发表《论十大关系》，其统领各项关系的基本方针是（　）。",
    "options": [
      {
        "key": "A",
        "text": "集中一切力量发展重工业"
      },
      {
        "key": "B",
        "text": "调动一切积极因素为社会主义事业服务"
      },
      {
        "key": "C",
        "text": "以确立社会主义市场经济为目标"
      },
      {
        "key": "D",
        "text": "以处理党内矛盾为唯一任务"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "方针强调调动一切积极因素。重工业与轻工业、农业的关系只是十大关系之一。",
    "chapterId": "ch4",
    "knowledgeIds": [
      15
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-31",
    "paperId": "mock-pro",
    "number": 31,
    "type": "single",
    "stem": "以下社会主义本质表述中，哪一项是接在“消灭剥削”后的内容？（　）",
    "options": [
      {
        "key": "A",
        "text": "消除两极分化"
      },
      {
        "key": "B",
        "text": "消除商品经济"
      },
      {
        "key": "C",
        "text": "取消市场调节"
      },
      {
        "key": "D",
        "text": "消灭个体经营"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "南方谈话的表述依次为解放生产力、发展生产力、消灭剥削、消除两极分化、最终达到共同富裕。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-32",
    "paperId": "mock-pro",
    "number": 32,
    "type": "single",
    "stem": "农村革命根据地得以创建、巩固和发展。作为其坚强后盾的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "广泛分布的国家市场"
      },
      {
        "key": "B",
        "text": "相当力量的正式红军"
      },
      {
        "key": "C",
        "text": "民族资产阶级掌握革命领导权"
      },
      {
        "key": "D",
        "text": "农村政治经济发展的平衡"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "相当力量的正式红军是坚强后盾。全国革命形势继续发展提供客观条件，党的有力领导和正确政策是重要主观条件。",
    "chapterId": "ch2",
    "knowledgeIds": [
      9
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-33",
    "paperId": "mock-pro",
    "number": 33,
    "type": "single",
    "stem": "要识别新民主主义文化，可用下列哪组特征？（　）",
    "options": [
      {
        "key": "A",
        "text": "科学的、商业的、精英的"
      },
      {
        "key": "B",
        "text": "民族的、科学的、大众的"
      },
      {
        "key": "C",
        "text": "民族的、封闭的、精英的"
      },
      {
        "key": "D",
        "text": "地方的、封闭的、大众的"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "其完整定位是无产阶级领导的人民大众的反帝反封建文化，特点为民族的、科学的、大众的。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-34",
    "paperId": "mock-pro",
    "number": 34,
    "type": "single",
    "stem": "“四马分肥”按四个方面分配企业利润。下面哪一项是其中的一项？（　）",
    "options": [
      {
        "key": "A",
        "text": "企业公积金"
      },
      {
        "key": "B",
        "text": "农业合作社分红"
      },
      {
        "key": "C",
        "text": "资方定息"
      },
      {
        "key": "D",
        "text": "土地入股报酬"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "四项为国家所得税、企业公积金、工人福利费和资方红利。资方定息对应全行业公私合营后。",
    "chapterId": "ch3",
    "knowledgeIds": [
      14
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-35",
    "paperId": "mock-pro",
    "number": 35,
    "type": "single",
    "stem": "党的十三大阐述社会主义初级阶段的科学内涵。以下判断同时说清了我国社会的性质和发展程度的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "我国已经是社会主义社会，社会主义发展仍处于初级阶段"
      },
      {
        "key": "B",
        "text": "我国已进入社会主义社会并已超越初级阶段"
      },
      {
        "key": "C",
        "text": "我国处在哪个阶段可由现代化目标直接决定"
      },
      {
        "key": "D",
        "text": "我国仍处于向社会主义过渡时期，尚未进入社会主义社会"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "第一层是已经进入社会主义社会，第二层是仍处于初级阶段。制定路线要同时把握社会性质和发展程度。",
    "chapterId": "ch6",
    "knowledgeIds": [
      21
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-36",
    "paperId": "mock-pro",
    "number": 36,
    "type": "single",
    "stem": "在调查研究中根据实际情况修正原有判断，并把修正后的判断交由实践检验。这最直接体现（　）。",
    "options": [
      {
        "key": "A",
        "text": "独立自主"
      },
      {
        "key": "B",
        "text": "实事求是"
      },
      {
        "key": "C",
        "text": "武装斗争"
      },
      {
        "key": "D",
        "text": "统一战线"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "从实际出发、理论联系实际并在实践中检验和发展真理，体现实事求是。",
    "chapterId": "ch1",
    "knowledgeIds": [
      4
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-37",
    "paperId": "mock-pro",
    "number": 37,
    "type": "single",
    "stem": "下列关于社会主义根本任务、经济建设与第一生产力的说法，正确的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "根本任务是稳定，市场经济是第一生产力"
      },
      {
        "key": "B",
        "text": "根本任务是科学技术，经济建设是第一生产力"
      },
      {
        "key": "C",
        "text": "根本任务是发展生产力，科学技术是第一生产力"
      },
      {
        "key": "D",
        "text": "根本任务是改革，科学技术是党的工作重点"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "发展生产力是社会主义的根本任务，经济建设是党和国家的工作重点，科学技术是第一生产力。",
    "chapterId": "ch6",
    "knowledgeIds": [
      23
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-38",
    "paperId": "mock-pro",
    "number": 38,
    "type": "single",
    "stem": "近代中国占支配地位的两对主要矛盾中，被称为“各种矛盾中最主要的矛盾”的是（　）。",
    "options": [
      {
        "key": "A",
        "text": "帝国主义和中华民族的矛盾"
      },
      {
        "key": "B",
        "text": "封建主义和人民大众的矛盾"
      },
      {
        "key": "C",
        "text": "国营经济和个体经济的矛盾"
      },
      {
        "key": "D",
        "text": "工人阶级和民族资产阶级的矛盾"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "近代中国两对主要矛盾分别是帝国主义和中华民族、封建主义和人民大众的矛盾。前一对是各种矛盾中最主要的。",
    "chapterId": "ch2",
    "knowledgeIds": [
      5
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-39",
    "paperId": "mock-pro",
    "number": 39,
    "type": "single",
    "stem": "处理中国共产党与民主党派的关系时，在坚持社会主义道路和共产党领导的前提下，适用的方针是（　）。",
    "options": [
      {
        "key": "A",
        "text": "民主集中制"
      },
      {
        "key": "B",
        "text": "长期共存、互相监督"
      },
      {
        "key": "C",
        "text": "民族平等、团结互助"
      },
      {
        "key": "D",
        "text": "团结—批评—团结"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "长期共存、互相监督对应共产党与民主党派的关系。民主集中制、民族平等团结互助、团结—批评—团结各有不同适用范围。",
    "chapterId": "ch4",
    "knowledgeIds": [
      17
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-40",
    "paperId": "mock-pro",
    "number": 40,
    "type": "single",
    "stem": "既体现改革的深刻性，又准确说明改革与社会主义制度关系的一组表述是（　）。",
    "options": [
      {
        "key": "A",
        "text": "中国的第二次革命，社会主义制度的自我完善和发展"
      },
      {
        "key": "B",
        "text": "改变国家社会性质，从根本上重新建立社会主义制度"
      },
      {
        "key": "C",
        "text": "否定已有社会主义制度，用另一制度取代"
      },
      {
        "key": "D",
        "text": "建立社会主义基本制度，改造一切个体经营"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "把改革称为中国的第二次革命，强调变革之深刻。改革的性质是社会主义制度的自我完善和发展。",
    "chapterId": "ch6",
    "knowledgeIds": [
      24
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-41",
    "paperId": "mock-pro",
    "number": 41,
    "type": "multi",
    "stem": "按照马克思主义中国化时代化的三层内涵，下列表述正确的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "把保持具体做法不变作为发展马克思主义的根本要求"
      },
      {
        "key": "B",
        "text": "将中国革命、建设和改革的实践经验上升为理论"
      },
      {
        "key": "C",
        "text": "用中国人民喜闻乐见的民族语言阐述马克思主义"
      },
      {
        "key": "D",
        "text": "运用马克思主义的立场、观点和方法解决中国实际问题"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "三个层次分别是解决中国问题、把中国经验上升为理论、用民族语言阐述马克思主义。理论随时代与实践发展，具体做法需要结合实际。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-42",
    "paperId": "mock-pro",
    "number": 42,
    "type": "multi",
    "stem": "下列关于毛泽东思想形成条件与活的灵魂的搭配，正确的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "战争与革命属于形成的时代背景"
      },
      {
        "key": "B",
        "text": "统一战线属于活的灵魂的基本方面"
      },
      {
        "key": "C",
        "text": "群众路线属于形成的理论基础"
      },
      {
        "key": "D",
        "text": "独立自主属于活的灵魂的基本方面"
      }
    ],
    "answer": [
      "A",
      "D"
    ],
    "explanation": "战争与革命是时代背景，独立自主同实事求是、群众路线共同构成活的灵魂。理论基础是马克思列宁主义，统一战线属于三大法宝。",
    "chapterId": "ch1",
    "knowledgeIds": [
      3,
      4
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-43",
    "paperId": "mock-pro",
    "number": 43,
    "type": "multi",
    "stem": "关于新民主主义革命的动力及各阶级定位，下列说法正确的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "无产阶级是最基本的动力并承担领导作用"
      },
      {
        "key": "B",
        "text": "城市小资产阶级因具有两面性而属于次要革命对象"
      },
      {
        "key": "C",
        "text": "城市小资产阶级是无产阶级的可靠同盟者"
      },
      {
        "key": "D",
        "text": "民族资产阶级具有两面性，也是革命动力之一"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "无产阶级、农民阶级、城市小资产阶级和民族资产阶级都是动力。两面性是教材对民族资产阶级的定位，城市小资产阶级是可靠同盟者。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-44",
    "paperId": "mock-pro",
    "number": 44,
    "type": "multi",
    "stem": "以下措施直接属于新民主主义经济纲领的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "保护民族工商业"
      },
      {
        "key": "B",
        "text": "没收官僚资产阶级的垄断资本归新民主主义国家所有"
      },
      {
        "key": "C",
        "text": "没收封建地主阶级的土地归农民所有"
      },
      {
        "key": "D",
        "text": "把民族资产阶级经营的企业一律收归国家"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "经济纲领是“两没收、一保护”。土地归农民，官僚资本归新民主主义国家，民族工商业受保护。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-45",
    "paperId": "mock-pro",
    "number": 45,
    "type": "multi",
    "stem": "下列哪些条件有助于在农村建立革命根据地并走农村包围城市道路？（　）",
    "options": [
      {
        "key": "A",
        "text": "农村群众有较强的革命愿望和一定的革命基础"
      },
      {
        "key": "B",
        "text": "近代中国政治经济发展极端不平衡，统治存在薄弱环节"
      },
      {
        "key": "C",
        "text": "有相当力量的正式红军作坚强后盾"
      },
      {
        "key": "D",
        "text": "全国革命形势继续向前发展"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "四项均属于农村包围城市道路的可能条件。完整的五项还包括党的有力领导和正确政策，这一项是重要主观条件。",
    "chapterId": "ch2",
    "knowledgeIds": [
      9
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-46",
    "paperId": "mock-pro",
    "number": 46,
    "type": "multi",
    "stem": "关于资本主义工商业的社会主义改造，以下说法正确的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "和平赎买是一种有偿改变资本主义私有制的方式"
      },
      {
        "key": "B",
        "text": "委托加工、计划订货等属于初级形式的国家资本主义"
      },
      {
        "key": "C",
        "text": "资方在任何阶段均按原有持股比例分享企业全部利润"
      },
      {
        "key": "D",
        "text": "社会主义国营经济掌握国家经济命脉，是实施和平改造的条件之一"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "和平赎买是有偿改造，初级形式包括委托加工、计划订货等。资方所得受限制并随阶段改变。强大的社会主义国营经济为和平改造提供条件。",
    "chapterId": "ch3",
    "knowledgeIds": [
      14
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-47",
    "paperId": "mock-pro",
    "number": 47,
    "type": "multi",
    "stem": "下列关于社会主义社会矛盾及其处理的说法，正确的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "人民群众和政府机关之间的矛盾一概按敌我矛盾处理"
      },
      {
        "key": "B",
        "text": "科学文化领域提倡“百花齐放、百家争鸣”"
      },
      {
        "key": "C",
        "text": "处理民族之间的矛盾，实行民族平等、团结互助"
      },
      {
        "key": "D",
        "text": "敌我矛盾与人民内部矛盾是两类不同性质的矛盾"
      }
    ],
    "answer": [
      "B",
      "C",
      "D"
    ],
    "explanation": "两类矛盾需要具体区分。人民群众与政府机关的矛盾按民主集中制原则处理。科学文化领域、民族之间各有对应方针。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16,
      17
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-48",
    "paperId": "mock-pro",
    "number": 48,
    "type": "multi",
    "stem": "关于邓小平对社会主义和市场经济的阐述，以下说法正确的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "把逐步实现共同富裕理解为所有人同时达到同一富裕程度"
      },
      {
        "key": "B",
        "text": "社会主义本质的概括同时涉及生产力和共同富裕"
      },
      {
        "key": "C",
        "text": "计划和市场都可以作为经济调节手段"
      },
      {
        "key": "D",
        "text": "调节中市场作用的大小可以单独决定社会制度性质"
      }
    ],
    "answer": [
      "B",
      "C"
    ],
    "explanation": "社会主义本质把解放和发展生产力与共同富裕等目标结合。计划和市场都属于经济手段，市场作用大小不能单独判定制度性质。共同富裕可以通过先富带动后富逐步实现。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20,
      25
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-49",
    "paperId": "mock-pro",
    "number": 49,
    "type": "multi",
    "stem": "“三个代表”重要思想的核心观点是一组统一的要求。下列配对准确的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "中国最广大人民——根本利益"
      },
      {
        "key": "B",
        "text": "中国最广大人民——完全一致的眼前利益"
      },
      {
        "key": "C",
        "text": "中国先进生产力——发展要求"
      },
      {
        "key": "D",
        "text": "中国先进文化——前进方向"
      }
    ],
    "answer": [
      "A",
      "C",
      "D"
    ],
    "explanation": "三个定语及其宾语须整体记忆，即先进生产力的发展要求、先进文化的前进方向、最广大人民的根本利益。根本利益和眼前利益属于不同层次。",
    "chapterId": "ch7",
    "knowledgeIds": [
      27
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-50",
    "paperId": "mock-pro",
    "number": 50,
    "type": "multi",
    "stem": "以下关于科学发展观及其相关论述的搭配，正确的有（　）。",
    "options": [
      {
        "key": "A",
        "text": "推动经济社会发展——科学发展观的第一要义"
      },
      {
        "key": "B",
        "text": "社会和谐——中国特色社会主义的本质属性"
      },
      {
        "key": "C",
        "text": "统筹兼顾——科学发展观的基本要求"
      },
      {
        "key": "D",
        "text": "外部环境——党面临的四种危险之一"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "推动经济社会发展是第一要义，社会和谐是中国特色社会主义的本质属性。统筹兼顾是根本方法，外部环境属于四大考验。",
    "chapterId": "ch8",
    "knowledgeIds": [
      29,
      30
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-51",
    "paperId": "mock-pro",
    "number": 51,
    "type": "judge",
    "stem": "1917 年俄国十月革命给中国送来了马克思列宁主义，这一历史事件与毛泽东思想形成的理论来源有关。　（　）",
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
    "explanation": "十月革命促进了马克思列宁主义在中国的传播。毛泽东思想形成发展的理论基础是马克思列宁主义。",
    "chapterId": "ch1",
    "knowledgeIds": [
      3
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-52",
    "paperId": "mock-pro",
    "number": 52,
    "type": "judge",
    "stem": "保护民族工商业是新民主主义经济纲领中极具特色的一项内容。　（　）",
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
    "explanation": "“两没收、一保护”中，“一保护”指保护民族工商业，有适应当时国情、区别对待不同资本的特点。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-53",
    "paperId": "mock-pro",
    "number": 53,
    "type": "judge",
    "stem": "科学发展观把“全面协调可持续”规定为根本方法。　（　）",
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
    "explanation": "全面协调可持续是基本要求，统筹兼顾才是根本方法。",
    "chapterId": "ch8",
    "knowledgeIds": [
      29
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-54",
    "paperId": "mock-pro",
    "number": 54,
    "type": "judge",
    "stem": "在党的十七大之后，中国特色社会主义理论体系继续发展。根据《中国共产党章程》总纲，习近平新时代中国特色社会主义思想是这一理论体系的重要组成部分。　（　）",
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
    "explanation": "党的十七大提出理论体系概念时列举当时已有的成果。党章总纲明确习近平新时代中国特色社会主义思想是这一理论体系的重要组成部分。",
    "chapterId": "intro",
    "knowledgeIds": [
      2,
      19
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-55",
    "paperId": "mock-pro",
    "number": 55,
    "type": "judge",
    "stem": "1956 年底社会主义改造基本完成，标志着我国从社会主义社会转入新民主主义社会。　（　）",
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
    "explanation": "历史进程的方向相反。1949 年至 1956 年底是从新民主主义向社会主义转变的过渡时期，改造基本完成后社会主义基本制度确立。",
    "chapterId": "ch3",
    "knowledgeIds": [
      11
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-56",
    "paperId": "mock-pro",
    "number": 56,
    "type": "judge",
    "stem": "陈云所说的统一市场中，国家市场是主体，一定范围内国家领导的自由市场是补充。　（　）",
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
    "explanation": "这是“三个主体、三个补充”中关于统一市场的一组，注意“国家领导”和“一定范围内”两个限定。",
    "chapterId": "ch4",
    "knowledgeIds": [
      18
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-57",
    "paperId": "mock-pro",
    "number": 57,
    "type": "judge",
    "stem": "因为无产阶级领导新民主主义革命，所以新民主主义革命的性质是无产阶级社会主义革命。　（　）",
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
    "explanation": "革命的性质由近代中国社会性质和革命任务决定，属于资产阶级民主主义革命。无产阶级领导决定其与旧民主主义革命的根本区别。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-58",
    "paperId": "mock-pro",
    "number": 58,
    "type": "judge",
    "stem": "社会主义初级阶段的“两层含义”中，第一层回答我国社会具有什么性质，第二层回答这一社会处在哪个发展阶段。　（　）",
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
    "explanation": "第一层是我国已经进入社会主义社会，第二层是这一社会主义社会仍处于初级阶段。",
    "chapterId": "ch6",
    "knowledgeIds": [
      21
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-59",
    "paperId": "mock-pro",
    "number": 59,
    "type": "judge",
    "stem": "《论十大关系》主要列举经济建设中的关系，因此汉族和少数民族的关系未列入其中。　（　）",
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
    "explanation": "十大关系同时涉及经济与政治等领域。汉族和少数民族的关系明确列在十大关系之中。",
    "chapterId": "ch4",
    "knowledgeIds": [
      15
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-60",
    "paperId": "mock-pro",
    "number": 60,
    "type": "judge",
    "stem": "统一战线、武装斗争和党的建设由毛泽东在《论十大关系》中概括为中国革命的三大法宝。　（　）",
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
    "explanation": "三大法宝出自《〈共产党人〉发刊词》。《论十大关系》是探索中国社会主义建设道路的文献。",
    "chapterId": "ch2",
    "knowledgeIds": [
      10
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-61",
    "paperId": "mock-pro",
    "number": 61,
    "type": "judge",
    "stem": "台湾问题是中国国内战争遗留下来的问题，属于中国内政。　（　）",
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
    "explanation": "国内战争遗留问题和中国内政是这道题的两个判断依据。",
    "chapterId": "ch6",
    "knowledgeIds": [
      26
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-62",
    "paperId": "mock-pro",
    "number": 62,
    "type": "judge",
    "stem": "和平赎买允许资本家在一定年限内从经营所得中取得一部分利润。　（　）",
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
    "explanation": "赎买是有偿改变资本主义私有制。取得利润有一定年限和比例，后续全行业公私合营阶段实行定息。",
    "chapterId": "ch3",
    "knowledgeIds": [
      14
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-63",
    "paperId": "mock-pro",
    "number": 63,
    "type": "judge",
    "stem": "将中国改革实践的经验总结并上升为理论，只属于马克思主义的传播方式，与丰富马克思主义本身无关。　（　）",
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
    "explanation": "将中国革命、建设和改革的实践经验提炼为理论，是丰富和发展马克思主义的一层内涵。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-64",
    "paperId": "mock-pro",
    "number": 64,
    "type": "judge",
    "stem": "用“团结—批评—团结”处理政治思想领域的人民内部矛盾，需要采用说服教育和讨论的方法。　（　）",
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
    "explanation": "政治思想领域的方针是“团结—批评—团结”，具体方法包括说服教育、讨论。",
    "chapterId": "ch4",
    "knowledgeIds": [
      17
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-65",
    "paperId": "mock-pro",
    "number": 65,
    "type": "judge",
    "stem": "改革中始终坚持的两条根本原则，可以概括为允许各类所有制等量发展和同时富裕。　（　）",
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
    "explanation": "两条原则是以社会主义公有制经济为主体、共同富裕。共同富裕可以逐步实现。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-66",
    "paperId": "mock-pro",
    "number": 66,
    "type": "judge",
    "stem": "帝国主义和中华民族的矛盾是近代中国各种矛盾中最主要的矛盾，这一判断还需要同“革命的中心问题”区别开来。　（　）",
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
    "explanation": "“最主要的矛盾”是在社会矛盾层面作判断。“革命的中心问题”问的是无产阶级领导权。",
    "chapterId": "ch2",
    "knowledgeIds": [
      5,
      7
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-67",
    "paperId": "mock-pro",
    "number": 67,
    "type": "judge",
    "stem": "过渡时期总路线把社会主义工业化与社会主义改造设计为两条先后完成的路线，改造完成后才开始工业化。　（　）",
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
    "explanation": "过渡时期总路线将社会主义建设与社会主义改造同时并举。工业化与三项改造相辅相成。",
    "chapterId": "ch3",
    "knowledgeIds": [
      12
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-68",
    "paperId": "mock-pro",
    "number": 68,
    "type": "judge",
    "stem": "“三个代表”重要思想在进一步回答建设什么样的党、怎样建设党的同时，也加深了对什么是社会主义、怎样建设社会主义的认识。　（　）",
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
    "explanation": "党的建设是“三个代表”重要思想突出的时代课题，它还发展了对社会主义及其建设问题的认识。",
    "chapterId": "ch7",
    "knowledgeIds": [
      27
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-69",
    "paperId": "mock-pro",
    "number": 69,
    "type": "judge",
    "stem": "大革命时期、抗日战争时期和解放战争时期，革命的主要对象没有发生过变化。　（　）",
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
    "explanation": "主要对象随具体阶段而变。大革命时期主要是北洋军阀，抗战时期主要是日本帝国主义，解放战争时期主要是美国支持下的国民党反动派。",
    "chapterId": "ch2",
    "knowledgeIds": [
      6
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-70",
    "paperId": "mock-pro",
    "number": 70,
    "type": "judge",
    "stem": "高级农业生产合作社取消土地报酬，主要生产资料归集体所有，实行按劳分配。　（　）",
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
    "explanation": "这些是高级社的识别点。土地入股并取得相应报酬是初级社的识别点。",
    "chapterId": "ch3",
    "knowledgeIds": [
      13
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-71",
    "paperId": "mock-pro",
    "number": 71,
    "type": "judge",
    "stem": "精神懈怠、能力不足、脱离群众、消极腐败，属于党所面临的“四大考验”。　（　）",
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
    "explanation": "这一组是四种危险。四大考验为执政、改革开放、市场经济、外部环境。",
    "chapterId": "ch8",
    "knowledgeIds": [
      30
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-72",
    "paperId": "mock-pro",
    "number": 72,
    "type": "judge",
    "stem": "毛泽东思想形成与邓小平理论形成面对的时代背景不同，前者对应战争与革命，后者对应和平与发展。　（　）",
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
    "explanation": "战争与革命、和平与发展分别对应两种理论成果形成时的时代主题，常以调换顺序的方式考查。",
    "chapterId": "ch1",
    "knowledgeIds": [
      3,
      20
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-73",
    "paperId": "mock-pro",
    "number": 73,
    "type": "judge",
    "stem": "农民问题是中国革命的基本问题。把农民称为革命的主力军，并不改变无产阶级的领导地位。　（　）",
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
    "explanation": "主力军和领导力量是不同定位。农民是主力军，无产阶级及其政党掌握领导权。",
    "chapterId": "ch2",
    "knowledgeIds": [
      7
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-74",
    "paperId": "mock-pro",
    "number": 74,
    "type": "judge",
    "stem": "按照社会主义初级阶段基本路线的固定搭配，自力更生、艰苦创业是“强国之路”。　（　）",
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
    "explanation": "自力更生、艰苦创业是根本立足点。“强国之路”对应改革开放。",
    "chapterId": "ch6",
    "knowledgeIds": [
      22
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-75",
    "paperId": "mock-pro",
    "number": 75,
    "type": "judge",
    "stem": "邓小平在南方谈话中把共同富裕放在社会主义本质概括的结尾，强调“最终达到共同富裕”。　（　）",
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
    "explanation": "“最终”提示实现目标需要经历发展过程。此前四项表述是解放生产力、发展生产力、消灭剥削、消除两极分化。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-76",
    "paperId": "mock-pro",
    "number": 76,
    "type": "judge",
    "stem": "敌我矛盾和人民内部矛盾有固定边界，任何条件下都不会相互转化。　（　）",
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
    "explanation": "在一定条件下，两类矛盾可以相互转化。判断具体矛盾要结合性质、条件与处理方法。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-77",
    "paperId": "mock-pro",
    "number": 77,
    "type": "judge",
    "stem": "全国革命形势的继续发展，为农村革命根据地的建立提供了客观条件。　（　）",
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
    "explanation": "全国革命形势对应客观条件。党的有力领导和正确政策对应重要主观条件，正式红军是坚强后盾。",
    "chapterId": "ch2",
    "knowledgeIds": [
      9
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-78",
    "paperId": "mock-pro",
    "number": 78,
    "type": "judge",
    "stem": "实行对外开放的依据之一，是对近代以来封闭导致经济停滞落后的历史教训的总结。　（　）",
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
    "explanation": "对外开放既总结闭关自守造成的历史教训，也着眼于通过国际竞争和合作推进发展。",
    "chapterId": "ch6",
    "knowledgeIds": [
      24
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-79",
    "paperId": "mock-pro",
    "number": 79,
    "type": "judge",
    "stem": "陈云在“三个主体、三个补充”中提出，工商业经营以个体经营为主体，以国家经营和集体经营为补充。　（　）",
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
    "explanation": "主体、补充的位置颠倒了。国家经营和集体经营是工商业经营的主体，一定数量的个体经营是补充。",
    "chapterId": "ch4",
    "knowledgeIds": [
      18
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-80",
    "paperId": "mock-pro",
    "number": 80,
    "type": "judge",
    "stem": "1945 年党的七大上，刘少奇对马克思主义中国化作了进一步阐述，并指出毛泽东思想是中国化的马克思主义。　（　）",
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
    "explanation": "1938 年是命题正式提出，1945 年是进一步阐述。两处会议及对应人物要分开识别。",
    "chapterId": "intro",
    "knowledgeIds": [
      1
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-81",
    "paperId": "mock-pro",
    "number": 81,
    "type": "judge",
    "stem": "新民主主义经济纲领中，没收的封建地主土地和没收的官僚垄断资本，都归新民主主义国家所有。　（　）",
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
    "explanation": "没收地主土地归农民所有，没收官僚资产阶级的垄断资本归新民主主义国家所有。要分别记清归属。",
    "chapterId": "ch2",
    "knowledgeIds": [
      8
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-82",
    "paperId": "mock-pro",
    "number": 82,
    "type": "judge",
    "stem": "独立自主要求把立足点放在依靠自身力量上，因此也允许在坚持这一立足点的同时学习国外有益经验。　（　）",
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
    "explanation": "独立自主强调独立思考、走自己的路。以自身力量为立足点与开展交流、学习有益经验可以并行。",
    "chapterId": "ch1",
    "knowledgeIds": [
      4
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-83",
    "paperId": "mock-pro",
    "number": 83,
    "type": "judge",
    "stem": "对科学文化领域的人民内部矛盾实行“长期共存、互相监督”，对共产党与民主党派的关系实行“百花齐放、百家争鸣”。　（　）",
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
    "explanation": "两条方针的对象被调换了。科学文化领域用“百花齐放、百家争鸣”，共产党与民主党派关系用“长期共存、互相监督”。",
    "chapterId": "ch4",
    "knowledgeIds": [
      17
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-84",
    "paperId": "mock-pro",
    "number": 84,
    "type": "judge",
    "stem": "新民主主义社会存在五种经济成分，其中主要的三种为社会主义经济、个体经济和国家资本主义经济。　（　）",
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
    "explanation": "三种主要经济成分是社会主义经济、个体经济和资本主义经济。国家资本主义经济是五种经济成分之一，不能替代此处的资本主义经济。",
    "chapterId": "ch3",
    "knowledgeIds": [
      11
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-85",
    "paperId": "mock-pro",
    "number": 85,
    "type": "judge",
    "stem": "社会主义市场经济理论承认计划、市场各有作用，可以把二者的优势结合起来。　（　）",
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
    "explanation": "计划和市场都是调节经济的手段，各有所长。社会主义实行市场经济可以结合两种手段的优势。",
    "chapterId": "ch6",
    "knowledgeIds": [
      25
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-86",
    "paperId": "mock-pro",
    "number": 86,
    "type": "judge",
    "stem": "“一化三改”是在《在晋绥干部会议上的讲话》中完整概括的新民主主义革命总路线。　（　）",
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
    "explanation": "讲话完整概括的总路线是无产阶级领导的、人民大众的、反对帝国主义、封建主义和官僚资本主义的革命。“一化三改”属于过渡时期总路线。",
    "chapterId": "ch2",
    "knowledgeIds": [
      6,
      12
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-87",
    "paperId": "mock-pro",
    "number": 87,
    "type": "judge",
    "stem": "“实现什么样的发展、怎样发展”是科学发展观集中回答的问题。　（　）",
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
    "explanation": "科学发展观集中回答发展问题。邓小平理论和“三个代表”重要思想分别突出社会主义建设与党的建设课题。",
    "chapterId": "ch8",
    "knowledgeIds": [
      29
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-88",
    "paperId": "mock-pro",
    "number": 88,
    "type": "judge",
    "stem": "“一个中心、两个基本点”中的“两个基本点”指坚持四项基本原则和坚持改革开放。　（　）",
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
    "explanation": "一个中心是以经济建设为中心，两个基本点分别是坚持四项基本原则、坚持改革开放。",
    "chapterId": "ch6",
    "knowledgeIds": [
      22
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-89",
    "paperId": "mock-pro",
    "number": 89,
    "type": "judge",
    "stem": "在毛泽东对我国当时社会矛盾的分析中，工人阶级同民族资产阶级的矛盾因涉及不同阶级，必定属于敌我矛盾。　（　）",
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
    "explanation": "在我国当时的具体条件下，毛泽东将工人阶级同民族资产阶级的矛盾归入人民内部矛盾，处理方法和具体条件会影响矛盾性质。",
    "chapterId": "ch4",
    "knowledgeIds": [
      16
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  },
  {
    "id": "mock-90",
    "paperId": "mock-pro",
    "number": 90,
    "type": "judge",
    "stem": "“发展才是硬道理”“发展是党执政兴国的第一要务”“推动经济社会发展是第一要义”，依次对应江泽民、邓小平和科学发展观。　（　）",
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
    "explanation": "前两组的提出者对调了。正确顺序是邓小平、江泽民、科学发展观。",
    "chapterId": "ch6",
    "knowledgeIds": [
      20,
      28,
      29
    ],
    "sourceLabel": "毛概期末模拟卷（含原版解析）"
  }
],
};
