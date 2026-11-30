import { TrendSignal } from '../types/graph';

// 2023–2025 标志性行业与升学现实风向标（Part 2：补齐全部 84 专业与 68 职业时间线）
export const TREND_SIGNALS_PART2: TrendSignal[] = [
  {
    id: 'sig-guokao-340w-police-2024',
    date: '2024-11',
    title: '2025 国考报名人数再破 340 万创新高，公安联考高入警率与定向专业优势凸显',
    sentiment: '规则/结构剧变',
    factSummary:
      '经济转型期体制内热度持续攀升，国考热门“三不限”岗位竞争超千人争一席；而法学、财税、会计、计算机及公安院校公安专业（公安联考入警率普遍 85%–95%+）的岗位壁垒优势极为明显。',
    takeawayForGrade10:
      '如果家庭看重体制内稳定性，千万别盲选“三不限”泛专业，高一选科和志愿阶段就要盯紧专业对口岗位池（法学/财税/计算机/公安技术等）。',
    source: '国家公务员局 / 2025 国考报名数据',
    majorIds: ['policing', 'public-admin', 'law', 'tax-fiscal', 'chinese-lit', 'cybersec'],
    careerIds: ['civil-servant', 'police-officer', 'cybersec-eng'],
    universityIds: ['ppsuc', 'cupl', 'ruc'],
    companyIds: ['gov-ministries'],
  },
  {
    id: 'sig-alphafold-nobel-2024',
    date: '2024-10',
    title: 'AI 蛋白质结构预测（AlphaFold）斩获诺贝尔化学奖，AI 制药与计算生物全面破圈',
    sentiment: '红利/扩张信号',
    factSummary:
      '2024 年诺贝尔化学奖授予蛋白质计算设计与结构预测突破，彻底验证了“AI+生命科学”的范式转移；传统湿实验生物岗仍偏卷，但懂深度学习的生物信息学与计算制药人才身价飙升。',
    takeawayForGrade10:
      '孩子如果喜欢生物或化学，千万别只死背传统实验，尽早结合数学、统计与编程（生物信息/计算化学），就能把“劝退生化”变成前沿高薪交叉赛道。',
    source: '诺贝尔奖委员会官方公告 (2024-10)',
    majorIds: ['bioinformatics', 'biology', 'chemistry', 'pharmacy'],
    careerIds: ['bioinfo-scientist', 'pharma-rd'],
    universityIds: ['tsinghua', 'pku', 'westlake', 'hzau', 'njau'],
    companyIds: ['google', 'roche', 'pfizer', 'wuxi-apptec'],
  },
  {
    id: 'sig-black-myth-aigc-2024',
    date: '2024-08',
    title: '《黑神话：悟空》全球爆火叠加 AI 视频大模型普及，精品游戏与 AIGC 视觉创作迎来分水岭',
    sentiment: '规则/结构剧变',
    factSummary:
      '国产首款 3A 单机大作全球破圈提振了高品质游戏引擎、叙事策划与美术设计信心；与此同时，可灵/即梦/Sora 等 AI 视频工具大幅压缩基础剪辑与低端美工岗位，把红利集中到具备顶级审美与 AI 工作流能力的创意导演和设计师手中。',
    takeawayForGrade10:
      '文创、设计与影视不再靠“堆人头熬夜画图剪片”，核心壁垒正转向审美底蕴、文化叙事力以及用 AI 工具一人撬动全管线的能力。',
    source: '行业公开数据 / AIGC 视觉产业观察',
    majorIds: ['digital-art', 'film-media', 'design', 'chinese-lit', 'history', 'journalism'],
    careerIds: ['game-dev', 'film-aigc-director', 'ux-id-designer', 'content-creator-pr'],
    universityIds: ['cuc', 'cafa', 'caa', 'bfa', 'zju'],
    companyIds: ['mihoyo', 'tencent', 'sony', 'nintendo'],
  },
  {
    id: 'sig-finance-paycut-quant-2024',
    date: '2024-07',
    title: '金融业限薪降本与量化交易强监管并行，券商投行与外资战略咨询持续缩编',
    sentiment: '风险/收缩警示',
    factSummary:
      'IPO 节奏阶段性收紧叠加央国企金融机构绩效追索扣回与限薪令落地，传统投行、券商研究与外资管理咨询（MBB）大幅缩减校招名额；同时程序化高频量化面临更严格合规约束。',
    takeawayForGrade10:
      '金融和咨询的“躺赢暴富滤镜”已彻底破碎：除非具备顶尖名校平台+硬核数理/产业复合背景，否则普通本科盲冲传统金融极易滑向基础营销岗。',
    source: '证监会监管规则 / 金融行业薪酬调研',
    majorIds: ['finance', 'fin-eng', 'economics', 'accounting', 'business-admin'],
    careerIds: ['ib-pe-vc', 'quant', 'mgmt-consulting', 'bank-fintech'],
    universityIds: ['pku', 'tsinghua', 'fudan', 'shufe', 'cufe', 'uibe'],
    companyIds: ['cicc', 'goldman-sachs', 'morgan-stanley', 'mckinsey'],
  },
  {
    id: 'sig-c919-satellite-2024',
    date: '2024-06',
    title: 'C919 国产大飞机进入多航司批量运营，中国低轨卫星互联网星座密集发射组网',
    sentiment: '红利/扩张信号',
    factSummary:
      '国产大飞机交付提速与“千帆星座”等商业低轨卫星密集组网，推动航空航天总装、卫星通信载荷、商业遥感数据处理与宇航级元器件测试需求进入十年增长期。',
    takeawayForGrade10:
      '国防七子与航天通信强校的毕业生不再局限于体制内院所，商业航天与大飞机供应链提供了越来越多市场化高薪岗位（但注意提前了解部分高校赴美理工留学的签证限制）。',
    source: '中国商飞 / 商业航天发射公告',
    majorIds: ['aerospace', 'telecom', 'gis-rs', 'astronomy', 'materials'],
    careerIds: ['aerospace-eng', 'gis-rs-eng', 'hardware-eng'],
    universityIds: ['buaa', 'hit', 'nwpu', 'bit', 'nuaa'],
    companyIds: ['comac', 'casc', 'spacex'],
  },
  {
    id: 'sig-gaokao-phy-chem-2024',
    date: '2024-06',
    title: '2024 年起新高考全国全面落地“物理+化学”强捆绑，高一理科选科规则彻底改写',
    sentiment: '规则/结构剧变',
    factSummary:
      '教育部新版《普通高校本科招生专业选考科目要求指引》自 2024 届起全面生效，绝大多数 985/211 理工农医核心专业从“仅选物理”升级为“物理+化学必选”。',
    takeawayForGrade10:
      '对北京偏理科生而言，“物理+化学”几乎是锁死全部工科与医学大门的唯一通行证，高一真正要权衡的是第 3 科选生物、地理还是政治。',
    source: '教育部高校招生选考科目指引 / 北京教育考试院',
    majorIds: ['cs', 'ic', 'electrical', 'clinical-med', 'mech', 'chem-eng'],
    careerIds: ['swe', 'ic-design', 'power-grid-eng', 'physician'],
    universityIds: ['tsinghua', 'pku', 'buaa', 'bit', 'bupt', 'bjut'],
  },
  {
    id: 'sig-k12-birthrate-wave-2024',
    date: '2024-05',
    title: '出生人口下降波浪传导至幼儿园与小学，多地停招学前专业，高中理科名师仍处窗口期',
    sentiment: '风险/收缩警示',
    factSummary:
      '全国幼儿园与小学入学高峰已过，多省开始合并小规模乡村小学并压减学前/小学教育师范招生；但因为初升高达峰滞后，高中扩招与数理化名师需求将延续至 2030 年前后。',
    takeawayForGrade10:
      '如果孩子有志于当老师，务必优先瞄准“高中数学/物理/化学/语文”等强学科方向或部属公费师范生，坚决避开低学段与泛教育学专业。',
    source: '教育部全国教育事业发展统计公报',
    majorIds: ['education', 'math', 'physics', 'chinese-lit', 'history'],
    careerIds: ['k12-teacher'],
    universityIds: ['bnu', 'ecnu', 'ccnu', 'nenu', 'snnu', 'swu'],
    companyIds: ['top-high-schools'],
  },
  {
    id: 'sig-med-drg-eye-anesthesia-2024',
    date: '2024-04',
    title: '医保 DRG/DIP 控费与种植牙集采全面落地，金眼科、无痛麻醉影像与高端医疗器械韧性突出',
    sentiment: '规则/结构剧变',
    factSummary:
      '集采与医保按病种付费深刻重塑医院绩效，民营口腔暴利时代结束，三甲临床大科室学历卷至博士+规培；而老龄化与无痛诊疗普及使眼科、麻醉、医学影像、康复治疗及国产高端 CT/手术机器人研发需求持续走强。',
    takeawayForGrade10:
      '学医一定要区分“大临床苦熬长周期”与“眼科/口腔/麻醉/影像/医疗器械研发”的差异，提前看清 5 年制医学学位（能考执业医师）与 4 年制医技理学的分水岭！',
    source: '国家医保局 / 国家卫健委医疗服务报告',
    majorIds: ['clinical-med', 'dentistry', 'optometry', 'anesthesiology', 'med-imaging', 'bme', 'nursing', 'tcm', 'public-health'],
    careerIds: ['physician', 'dentist', 'ophthalmologist', 'anesthesia-imaging-doc', 'med-device-eng', 'nurse-specialist', 'tcm-doctor'],
    universityIds: ['pumc', 'ccmu', 'fudan', 'sjtu', 'scu', 'wmu', 'bucm'],
    companyIds: ['pumch', 'aier-tongren', 'hxkq', 'mindray'],
  },
  {
    id: 'sig-foreign-lang-ai-cut-2024',
    date: '2024-03',
    title: 'AI 实时翻译冲击纯语言岗，多所 985/211 缩减外语招生，“外语+出海/跨境电商”成主航道',
    sentiment: '风险/收缩警示',
    factSummary:
      '随着大模型多语种翻译接近人类水平，纯翻译与文字校对需求锐减，中科大、河南大学等多所高校陆续撤销或压减英语/小语种本科规模；但具备跨文化谈判力的跨境电商与品牌出海操盘手依然紧缺。',
    takeawayForGrade10:
      '把外语当成“放大其他专业价值的加分项”（例如理工/法学/商科 + 流利英语），远比把外语当成唯一主修专业安全得多。',
    source: '高校专业撤销公告 / 跨境电商人才报告',
    majorIds: ['foreign-lang', 'intl-trade', 'journalism', 'marketing'],
    careerIds: ['crossborder-trade', 'brand-growth', 'diplomat-gr'],
    universityIds: ['bfsu', 'sisu', 'uibe'],
    companyIds: ['shein-anker', 'amazon', 'alibaba'],
  },
  {
    id: 'sig-civil-arch-shrink-water-2024',
    date: '2024-02',
    title: '地产与建筑设计院持续深度缩编，万亿国债投向国家水网、抽水蓄能与企业安全 EHS',
    sentiment: '风险/收缩警示',
    factSummary:
      '房地产开发投资回落导致传统房建土木与建筑设计院大幅裁员减招，多所名校将土木升级为智能建造；与此同时，大型水利水电工程、抽水蓄能电站以及新能源/化工大厂强制安全生产（EHS）走出独立稳健行情。',
    takeawayForGrade10:
      '同样是“大基建”，传统房建土木已进入下行长周期，但水利水电、能源电网、安全工程（EHS）与央企海外基建依然有扎实需求。',
    source: '住建部 / 水利部与应急管理部公开数据',
    majorIds: ['civil', 'architecture', 'hydraulic', 'safety-eng', 'env-eng'],
    careerIds: ['civil-arch-eng', 'hydraulic-env-eng'],
    universityIds: ['tongji', 'seu', 'hhu', 'tju', 'bjut'],
    companyIds: ['cscec', 'cssc-ctg'],
  },
  {
    id: 'sig-ev-battery-global-2024',
    date: '2024-01',
    title: '中国新能源汽车产销量占全球超六成，固态电池、智驾与海外建厂重构汽车与材料就业',
    sentiment: '红利/扩张信号',
    factSummary:
      '中国汽车出口跃居全球第一，比亚迪、宁德时代、华为智选车及小米汽车掀起全产业链技术竞速；固态电池、热管理、碳化硅电控与车企出海供应链成为机械/车辆/材料/化工专业的高薪主引擎。',
    takeawayForGrade10:
      '机械、车辆、材料、化工这些过去被吐槽的“传统工科”，只要精准绑定新能源车三电、固态电池和智能装备，起薪与上限都已大幅改观。',
    source: '中汽协 / 全球动力电池装机数据',
    majorIds: ['vehicle', 'mech', 'materials', 'chem-eng', 'energy'],
    careerIds: ['ev-battery-eng', 'mech-struct-eng', 'chem-process-eng'],
    universityIds: ['bit', 'tsinghua', 'tongji', 'jlu', 'hfut', 'whut'],
    companyIds: ['byd', 'catl', 'tesla', 'xiaomi', 'basf', 'wanhua'],
  },
  {
    id: 'sig-industrial-sw-eda-2023',
    date: '2023-12',
    title: '国产芯片 EDA、工业 CAE 仿真软件与高端科学仪器替代提速，成最抗周期硬核工科',
    sentiment: '红利/扩张信号',
    factSummary:
      '在外部科技封锁倒逼下，国产工业仿真软件、芯片 EDA 工具与高端质谱/光学检测仪器获得长期专项投入，既懂数理仿真又会写 C++ 算法的复合人才极其稀缺且几乎无 35 岁危机。',
    takeawayForGrade10:
      '数学/物理底子硬、又不爱纯商业互联网内卷的孩子，可以重点关注芯片 EDA、CAE 工业软件与精密仪器研发这类“越老越吃香”的硬核赛道。',
    source: '工信部工业软件与科学仪器专项观察',
    majorIds: ['instrumentation', 'ic', 'cs', 'math', 'physics', 'mech'],
    careerIds: ['eda-industrial-sw', 'ic-design'],
    universityIds: ['tju', 'buaa', 'xidian', 'uestc', 'hit'],
    companyIds: ['huawei', 'siemens'],
  },
  {
    id: 'sig-outdoor-fashion-boom-2023',
    date: '2023-11',
    title: '户外机能消费（冲锋衣/越野/滑雪）与中国快时尚跨境出海爆发，功能面料与潮牌设计逆势走俏',
    sentiment: '红利/扩张信号',
    factSummary:
      '传统大众女装内卷严重，但始祖鸟/安踏系高端户外防水透气功能面料研发，以及 SHEIN 等跨境快时尚柔性供应链，为纺织材料与服装设计打开了高薪细分出口。',
    takeawayForGrade10:
      '服装纺织早已不只是“做裁缝”，往高分子功能性新材料、运动机能设计或跨境爆品供应链切入，成长空间远超传统印象。',
    source: '中国纺织工业联合会 / 运动消费研报',
    majorIds: ['fashion-textile', 'design', 'materials'],
    careerIds: ['fashion-designer', 'crossborder-trade'],
    universityIds: ['dhu', 'cafa'],
    companyIds: ['anta-nike', 'shein-anker'],
  },
  {
    id: 'sig-strategic-minerals-2023',
    date: '2023-10',
    title: '锂、铜、稀土等新能源战略矿产全球新一轮找矿热潮，地矿央企与出海矿企待遇回升',
    sentiment: '红利/扩张信号',
    factSummary:
      '新能源车、光伏与 AI 算力中心对铜、锂、稀土等关键金属的长期需求爆发，国家启动新一轮找矿突破战略行动，矿业央企与紫金等国际化矿企大幅提高地质与地球物理勘探人员薪酬。',
    takeawayForGrade10:
      '地质工程/资源勘查属于典型的“低分高回报”特色工科，若不排斥前期野外或海外项目驻场，性价比远高于同分段的普通泛文科。',
    source: '自然资源部新一轮找矿突破战略行动',
    majorIds: ['geology', 'gis-rs', 'ocean-sci'],
    careerIds: ['geology-resource'],
    universityIds: ['cug', 'cumt', 'cup'],
    companyIds: ['sinopec'],
  },
  {
    id: 'sig-actuary-pension-ifrs17-2023',
    date: '2023-09',
    title: '个人养老金制度全面推开与保险 IFRS17 新准则落地，持证精算师成金融业“抗周期金饭碗”',
    sentiment: '红利/扩张信号',
    factSummary:
      '相比券商投行的剧烈周期波动，人口深度老龄化带来的长寿风险、商业健康险精细定价与会计新准则实施，使全国仅数千人的正精算师群体保持极高稳定性。',
    takeawayForGrade10:
      '数学与统计很强、既想要金融高薪又不想承受二级市场大起大落的孩子，精算学/统计学是极佳的稳健精英路线。',
    source: '国家金融监督管理总局 / 中国精算师协会',
    majorIds: ['actuarial', 'stats', 'math', 'fin-eng'],
    careerIds: ['actuary'],
    universityIds: ['cufe', 'shufe', 'nankai', 'ruc'],
    companyIds: ['pingan-aia'],
  },
  {
    id: 'sig-seed-agritech-2023',
    date: '2023-08',
    title: '国家种业振兴与无人机智慧农业普及，生物育种与精准营养食品成低调铁饭碗',
    sentiment: '红利/扩张信号',
    factSummary:
      '粮食安全战略叠加基因编辑育种与大疆农业无人机规模普及，头部种企（先正达/中粮）与农科院/定向选调为农学和生物技术毕业生提供了竞争远低于热门专业的稳健发展通道。',
    takeawayForGrade10:
      '农学与食品科学绝非“面朝黄土背朝天”，高分捡漏中国农大等 985 走生物育种、食品研发或体制内选调，是极务实的差异化策略。',
    source: '农业农村部种业振兴行动进展',
    majorIds: ['agriculture', 'food-sci', 'biology'],
    careerIds: ['agritech-eng', 'food-rd'],
    universityIds: ['cau', 'njau', 'hzau', 'nwafu', 'jiangnan'],
    companyIds: ['syngenta-cofco', 'dji'],
  },
  {
    id: 'sig-cybersec-iot-harmony-2023',
    date: '2023-07',
    title: '数据安全法强监管 + 鸿蒙原生与智能硬件出海，网安与嵌入式物联网成抗卷主力',
    sentiment: '红利/扩张信号',
    factSummary:
      '政企关键信息系统安全合规成为刚性预算，叠加华为鸿蒙生态、车联网、AI 眼镜与智能家居出海热潮，网络安全攻防专家与懂端云协同的嵌入式/IoT 工程师保持稳健扩容。',
    takeawayForGrade10:
      '计算机大类下，网络安全和偏硬件底层的物联网/嵌入式比纯写网页或普通 App 更有护城河，也更不易遭遇中年替代焦虑。',
    source: '网信办数据安全治理 / 智能终端出海报告',
    majorIds: ['cybersec', 'iot', 'ee-info', 'telecom'],
    careerIds: ['cybersec-eng', 'iot-eng', 'embedded-eng'],
    universityIds: ['bupt', 'xidian', 'uestc', 'whu', 'nudt'],
    companyIds: ['huawei', 'xiaomi', 'apple', 'dji'],
  },
];
