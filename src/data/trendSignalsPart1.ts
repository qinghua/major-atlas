import { TrendSignal } from '../types/graph';

// 2025–2026 标志性行业与升学现实风向标（Part 1）
export const TREND_SIGNALS_PART1: TrendSignal[] = [
  {
    id: 'sig-dartmouth-math-phd-2026',
    date: '2026-11',
    title: '常春藤达特茅斯学院宣布暂停 2027–2028 学年数学博士招生，全美多校收紧 PhD 经费',
    sentiment: '风险/收缩警示',
    factSummary:
      '事实纠偏：并非撤销本科数学系，而是因美国联邦科研经费（NSF/NIH）收紧、高校预算赤字与研究生津贴成本上升，达特茅斯宣布暂停 2027–2028 学年数学 PhD 招生（原每年招 7–9 人），此前乔治·华盛顿大学等也曾暂停数学等博士招生，在读博士资助不受影响。',
    takeawayForGrade10:
      '过去“读纯基础学科→去美国拿全奖读博做教职”的单行道不确定性显著增大；若选数学/物理/天文等基础学科，务必同步培养编程、AI 或工程交叉能力，并兼顾国内与欧陆/港新科研路径。',
    source: '达特茅斯学院公告 / Inside Higher Ed / 公开报道',
    majorIds: ['math', 'physics', 'astronomy', 'stats', 'philosophy'],
    careerIds: ['scientist-prof', 'quant'],
    universityIds: ['pku', 'ustc', 'tsinghua', 'fudan', 'nju'],
  },
  {
    id: 'sig-china-grad-1270w-2026',
    date: '2026-06',
    title: '2026 届全国高校毕业生突破 1,270 万人，招聘全面转向“AI+垂直行业”与实体出海',
    sentiment: '规则/结构剧变',
    factSummary:
      '全国高校毕业生人数再创新高，通用纯文职与缺乏硬技能的普通本科求职周期拉长；但硬科技制造、AI 工程落地与中企全球化出海岗位逆势保持较高薪酬溢价。',
    takeawayForGrade10:
      '高一就要建立“硬技能+行业壁垒”意识：不要把大学四年混成一张泛泛的通识文凭，尽早把专业技能与 AI 工具、产业实践或高壁垒执业资格绑定。',
    source: '教育部 / 中国新闻网 2026 就业报告',
    majorIds: ['business-admin', 'marketing', 'hr-mgmt', 'economics', 'public-admin', 'sociology'],
    careerIds: ['brand-growth', 'product-manager', 'ux-researcher', 'mgmt-consulting', 'civil-servant'],
  },
  {
    id: 'sig-moe-2026-catalog-2026',
    date: '2026-04',
    title: '教育部 2026 本科专业目录首设「交叉学科」门类，北航/哈工大等 9 校超常布局具身智能',
    sentiment: '红利/扩张信号',
    factSummary:
      '教育部正式在本科目录新增“交叉学科”门类，纳入未来机器人、具身智能、脑机科学与技术、低空经济与管理、生物制造、数字金融等前沿专业；同时高校年度专业调整率首次突破 10%，大批落后饱和专业点被坚决撤销。',
    takeawayForGrade10:
      '等孩子 2028/2029 年高考时，“AI+机器人/生物/金融/空天”交叉专业会成为 985/211 的主力招生班型，高一打牢“物理+化学”底座才能全部解锁这些新赛道。',
    source: '中华人民共和国教育部 / 第一财经',
    majorIds: ['robotics', 'ai', 'automation', 'bme', 'bioinformatics', 'fin-eng', 'agriculture'],
    careerIds: ['robotics-ad-eng', 'ai-algo', 'bioinfo-scientist', 'agritech-eng'],
    universityIds: ['buaa', 'hit', 'tsinghua', 'sjtu', 'zju'],
  },
  {
    id: 'sig-ai-coding-junior-dev-2026',
    date: '2026-03',
    title: 'AI 编程助手全面进入大厂研发流，初级页面/CRUD 开发岗缩编，系统架构与 AI Infra 抢手',
    sentiment: '规则/结构剧变',
    factSummary:
      '国内外科技巨头普遍将 AI 编程工具纳入日常开发，代码生成率大幅提升，导致只会写简单页面与常规增删改查的初级前端/后端岗位明显收紧；相反，懂分布式系统、GPU 算力集群调度（AI Infra）与端到端 AI 应用工程的工程师身价坚挺。',
    takeawayForGrade10:
      '学计算机绝不再等于“背语法写普通代码”；未来最吃香的是数学逻辑强、懂底层操作系统/硬件原理、能指挥 AI 解决复杂系统问题的硬核工程师。',
    source: '科技大厂校招动态 / 行业招聘白皮书',
    majorIds: ['cs', 'se', 'big-data', 'mis'],
    careerIds: ['swe', 'frontend-client', 'cloud-infra', 'data-scientist'],
    companyIds: ['bytedance', 'tencent', 'alibaba', 'google', 'microsoft'],
  },
  {
    id: 'sig-chip-salary-rational-2026',
    date: '2026-02',
    title: '半导体行业告别薪酬泡沫进入理性期：AI 算力芯片与模拟 IC 仍紧缺，数字前端回归均衡',
    sentiment: '规则/结构剧变',
    factSummary:
      '2025–2026 年芯片行业跳槽溢价从巅峰期的 30%–50% 回落至 10%–20%；普通消费类芯片设计趋于饱和，但 AI 训练/推理芯片、车规芯片、高端模拟 IC 及国产 EDA/光刻设备研发依然供不应求。',
    takeawayForGrade10:
      '选集成电路/电子信息不要冲着“躺拿百万年薪”的旧传言去，要奔着扎实读研、深耕模拟/射频/AI算力/EDA等真正高壁垒底层方向去。',
    source: '半导体行业人才趋势报告 (2026)',
    majorIds: ['ic', 'ee-info', 'optoelectronics', 'instrumentation'],
    careerIds: ['ic-design', 'semiconductor-process', 'eda-industrial-sw', 'hardware-eng'],
    companyIds: ['huawei', 'nvidia', 'smic', 'tsmc', 'asml'],
  },
  {
    id: 'sig-low-altitude-economy-2026',
    date: '2026-01',
    title: '低空经济步入规模商业化试点，eVTOL、无人机物流与三维高精地图人才紧缺',
    sentiment: '红利/扩张信号',
    factSummary:
      '继连续写入政府工作报告后，多地开放低空飞行试点与城市无人机配送航线，推动飞控算法、复合材料、空域调度、低空雷达通信与时空高精地图等交叉岗位高速增长。',
    takeawayForGrade10:
      '航空航天、交通运输、测绘遥感（GIS）和自动化这些过去被视为“传统”的工科，正借低空经济和商业航天迎来全新的高薪市场化出口。',
    source: '中国民航局 / 低空经济产业发展报告',
    majorIds: ['aerospace', 'transport', 'gis-rs', 'automation', 'materials'],
    careerIds: ['aviation-transport', 'aerospace-eng', 'gis-rs-eng'],
    companyIds: ['dji', 'comac', 'casc'],
  },
  {
    id: 'sig-china-shipbuilding-boom-2025',
    date: '2025-11',
    title: '中国造船手持订单占全球超 60%，绿色甲醇与 LNG 船迎来十年超级景气周期',
    sentiment: '红利/扩张信号',
    factSummary:
      '全球老旧船队进入绿色减排换代潮，中国船厂承接了全球六成以上新船订单，各大船厂排期已至 2028 年之后；大型邮轮、LNG 运输船与深海油气装备急缺总体设计与海工人才。',
    takeawayForGrade10:
      '船舶与海洋工程虽然招生盘小、名气不如计算机响亮，但恰恰因为“不卷+订单爆满”，是中等高分段理科生进入大国重器央企的低调高性价比路线。',
    source: '工信部船舶工业运行数据',
    majorIds: ['marine-eng', 'ocean-sci', 'mech'],
    careerIds: ['marine-career', 'mech-struct-eng'],
    universityIds: ['hrbeu', 'sjtu', 'dlut', 'ouc'],
    companyIds: ['cssc-ctg'],
  },
  {
    id: 'sig-nuclear-ai-power-2025',
    date: '2025-10',
    title: '我国连续多年每年核准约 10 台核电机组，AI 算力巨量耗电推高电网与核能投资',
    sentiment: '红利/扩张信号',
    factSummary:
      '全球 AI 数据中心爆发式耗电使“算力的尽头是电力”成为共识；国内核电核准常态化推进，可控核聚变研发投入大增，同时特高压与新型电力系统持续扩容。',
    takeawayForGrade10:
      '电气工程、能源动力、核工程与新能源科学与工程属于“AI 时代卖水人”，极少受算法内卷替代，是兼顾高稳定性与成长性的工科压舱石。',
    source: '国家能源局 / 国务院核电核准公告',
    majorIds: ['nuclear', 'electrical', 'energy', 'new-energy'],
    careerIds: ['nuclear-eng', 'power-grid-eng', 'renewable-eng'],
    universityIds: ['tsinghua', 'xjtu', 'ncepu', 'hrbeu', 'hust'],
    companyIds: ['cgn-cnnc', 'state-grid'],
  },
  {
    id: 'sig-ai-optical-module-2025',
    date: '2025-09',
    title: 'AI 万卡集群引爆 800G/1.6T 高速光模块与硅光芯片需求，光电信息工程成黑马',
    sentiment: '红利/扩张信号',
    factSummary:
      '大模型训练对数据中心光互联带宽提出指数级要求，叠加车载激光雷达普及与 AR 眼镜光学升级，光通信与精密光学工程师成为近两年招聘最紧俏的细分硬科技之一。',
    takeawayForGrade10:
      '如果孩子物理光学学得不错又不想去计算机里死卷，光电信息科学与工程和通信工程是衔接 AI 硬件红利的绝佳低调切口。',
    source: '光通信产业研报 / 华为与光模块龙头年报',
    majorIds: ['optoelectronics', 'telecom', 'physics'],
    careerIds: ['optical-eng', 'hardware-eng'],
    universityIds: ['hust', 'zju', 'tju', 'uestc', 'bit'],
  },
  {
    id: 'sig-esg-cbam-climate-2025',
    date: '2025-08',
    title: '欧盟碳关税（CBAM）全面临近与 A 股强制 ESG 披露推进，碳核算与气候合规岗走俏',
    sentiment: '红利/扩张信号',
    factSummary:
      '随着欧盟碳边境调节机制进入实质执行阶段、国内头部上市公司强制发布可持续发展（ESG）报告，电池/汽车/钢铁出海企业及四大会计师事务所急招懂碳足迹核算、气象风险建模与绿色金融的人才。',
    takeawayForGrade10:
      '环境工程、大气科学（气象）不再只是“测水质/报天气”，结合碳中和合规、国际贸易规则与数据分析正在长出全新高薪岗位。',
    source: '沪深北交易所 ESG 指引 / 欧盟 CBAM 法规',
    majorIds: ['env-eng', 'meteorology', 'new-energy', 'economics', 'ocean-sci'],
    careerIds: ['climate-esg', 'hydraulic-env-eng'],
    universityIds: ['nuist', 'tsinghua', 'pku', 'nju'],
  },
  {
    id: 'sig-china-pet-economy-2025',
    date: '2025-07',
    title: '中国城镇宠物突破 1.2 亿只步入“老龄化”，宠物专科医疗与营养研发逆周期高增',
    sentiment: '红利/扩张信号',
    factSummary:
      '在整体消费分级背景下，“它经济”保持两位数韧性增长，伴随大量宠物进入中老年，宠物骨科/牙科/肿瘤专科执业兽医及功能性宠物鲜粮营养研发人才持续紧缺。',
    takeawayForGrade10:
      '动物医学（兽医）和食品科学正借情绪消费与大健康趋势彻底摆脱“土气”旧印象，适合真正喜爱动物、想避开传统热门红海的理科生。',
    source: '中国宠物行业白皮书 (2025)',
    majorIds: ['vet-med', 'food-sci', 'biology'],
    careerIds: ['vet-doctor', 'food-rd'],
    universityIds: ['cau', 'njau', 'hzau', 'swu'],
    companyIds: ['newruipeng-pet'],
  },
  {
    id: 'sig-school-psychologist-2025',
    date: '2025-06',
    title: '教育部持续推进中小学配齐专职心理教师，青少年心理与运动康复关注度大增',
    sentiment: '红利/扩张信号',
    factSummary:
      '全国多省市落实每所中小学至少配备 1 名专职心理健康教师与“每天一节体育课/中考体育提分”政策，带动应用心理学、体育教育与运动康复治疗需求同步抬升。',
    takeawayForGrade10:
      '心理学与体育/康复虽前期商业变现较慢，但政策刚需托底了体制内学校岗位，想走商业高薪路线则需早做读研或专业资质规划。',
    source: '教育部学生心理健康与学校体育工作文件',
    majorIds: ['psychology', 'sports', 'rehab', 'education'],
    careerIds: ['counselor-coach', 'sports-health-pro', 'rehab-therapist'],
    universityIds: ['bnu', 'ecnu', 'ccnu', 'bsu'],
  },
  {
    id: 'sig-gold-tax-4-crossborder-2025',
    date: '2025-05',
    title: '金税四期大数据征管全面铺开 + 中企海外建厂潮，跨境财税与供应链管理身价看涨',
    sentiment: '规则/结构剧变',
    factSummary:
      '基础记账核算被 AI 与财务共享中心加速替代，但金税四期严监管叠加新能源/制造业赴东南亚、墨西哥、欧洲建厂，懂国际税收协定、关务与全球供应链韧性的复合专家极其抢手。',
    takeawayForGrade10:
      '会计、财税、国贸与供应链不能只停留在“算账跟单”，往 CPA/税务师 + 英语 + 全球化业务合规升级，才能拿到时代增量红利。',
    source: '国家税务总局 / 跨境制造出海调研报告',
    majorIds: ['tax-fiscal', 'accounting', 'supply-chain', 'intl-trade', 'ie'],
    careerIds: ['tax-specialist', 'cpa-finance', 'supply-chain-mgr', 'crossborder-trade'],
    universityIds: ['shufe', 'cufe', 'uibe', 'ruc', 'xmu'],
    companyIds: ['pwc', 'shein-anker'],
  },
  {
    id: 'sig-lawyer-750k-overseas-ip-2025',
    date: '2025-04',
    title: '全国执业律师突破 75 万人竞争白热化，涉外合规与硬科技专利诉讼成稀缺高薪口',
    sentiment: '风险/收缩警示',
    factSummary:
      '五年间执业律师暴增超六成叠加 IPO 放缓，普通民商事与常规非诉案源严重内卷；但中企出海遭遇欧美专利战、数据合规与反垄断调查，催生了高溢价的“理工+法律+外语”知产与涉外律师需求。',
    takeawayForGrade10:
      '偏理科但表达逻辑极佳的孩子，未来完全可以走“理工本科 + 法硕/专利代理师”的跨界高壁垒路线，比纯文科卷普通法学稀缺得多！',
    source: '司法部律师工作统计 / 涉外法治报道',
    majorIds: ['law', 'intl-politics', 'foreign-lang'],
    careerIds: ['corporate-lawyer', 'ip-patent-lawyer', 'diplomat-gr'],
    universityIds: ['cupl', 'pku', 'ruc', 'whu', 'ecupl'],
    companyIds: ['junhe', 'huawei'],
  },
  {
    id: 'sig-deepseek-ai-boom-2025',
    date: '2025-01',
    title: 'DeepSeek 开源大模型震动全球，国产算力生态与 AI 一人独立开发者浪潮爆发',
    sentiment: '红利/扩张信号',
    factSummary:
      '中国团队以极高工程效率开源世界级推理大模型，大幅拉低全行业 AI 调用成本，直接引爆国产 GPU 算力适配、AI 应用产品经理、AI 算法研究及极小团队科技创业热潮。',
    takeawayForGrade10:
      'AI 不再只是美国硅谷的专利，中国本土已具备世界一流大模型生态；无论未来选什么专业，“深度驾驭 AI 放大个人产出”都将成为核心竞争力。',
    source: '科技行业公开报道 (2025-01)',
    majorIds: ['ai', 'cs', 'big-data', 'math', 'stats'],
    careerIds: ['ai-algo', 'cloud-infra', 'product-manager', 'tech-founder'],
    universityIds: ['zju', 'tsinghua', 'pku', 'ustc', 'nju'],
    companyIds: ['deepseek', 'nvidia', 'huawei', 'openai'],
  },
  {
    id: 'sig-unitree-humanoid-2025',
    date: '2025-01',
    title: '宇树科技等人形机器人登上春晚并加速量产，具身智能迎来工程化落地元年',
    sentiment: '红利/扩张信号',
    factSummary:
      '国产人形机器人在运动控制、减速器/灵巧手精密结构与端到端视觉模型上快速突破，带动机器人工程、自动化、机械结构与嵌入式底层固件岗位全面升温。',
    takeawayForGrade10:
      '相比纯写屏幕里的代码，把 AI 装进物理世界（机器人、智驾车、无人机、智能穿戴）是未来十年最抗替代、且中国产业链优势最明显的超级赛道。',
    source: '央视春晚 / 具身智能产业报告 (2025)',
    majorIds: ['robotics', 'automation', 'mech', 'ee-info', 'iot'],
    careerIds: ['robotics-ad-eng', 'embedded-eng', 'mech-struct-eng', 'iot-eng'],
    universityIds: ['hit', 'tsinghua', 'sjtu', 'buaa', 'bit'],
    companyIds: ['unitree', 'tesla', 'dji'],
  },
];
