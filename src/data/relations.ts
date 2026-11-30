import {
  UniversityMajorEdge,
  MajorCareerEdge,
  CareerCompanyEdge,
} from '../types/graph';
import {
  UNIVERSITY_MAJOR_EDGES_EXTRA,
  MAJOR_CAREER_EDGES_EXTRA,
  CAREER_COMPANY_EDGES_EXTRA,
} from './relationsExtra';

// Helper to build University -> Major edges concisely and keep readability high
const buildUM = (
  universityId: string,
  flagships: string[],
  regulars: string[] = []
): UniversityMajorEdge[] => [
  ...flagships.map((majorId) => ({ universityId, majorId, isFlagship: true })),
  ...regulars.map((majorId) => ({ universityId, majorId, isFlagship: false })),
];

const UNIVERSITY_MAJOR_EDGES_CORE: UniversityMajorEdge[] = [
  // C9
  ...buildUM('tsinghua', ['cs', 'ai', 'ic', 'electrical', 'automation', 'architecture', 'finance', 'math', 'physics', 'mech', 'materials', 'ie', 'design'], ['se', 'ee-info', 'robotics', 'energy', 'chem-eng', 'bme', 'biology', 'chemistry', 'economics', 'law', 'civil', 'vehicle', 'aerospace', 'journalism', 'digital-art']),
  ...buildUM('pku', ['math', 'physics', 'chemistry', 'biology', 'cs', 'ai', 'finance', 'economics', 'law', 'chinese-lit', 'history', 'clinical-med', 'dentistry', 'intl-politics', 'stats', 'psychology'], ['ic', 'pharmacy', 'public-health', 'nursing', 'foreign-lang', 'journalism', 'accounting', 'business-admin', 'fin-eng']),
  ...buildUM('fudan', ['clinical-med', 'finance', 'economics', 'math', 'ic', 'ai', 'journalism', 'intl-politics', 'chinese-lit', 'history', 'chemistry', 'biology', 'pharmacy'], ['cs', 'se', 'physics', 'stats', 'law', 'accounting', 'public-health', 'foreign-lang', 'fin-eng', 'psychology']),
  ...buildUM('sjtu', ['cs', 'ai', 'ee-info', 'ic', 'clinical-med', 'dentistry', 'mech', 'robotics', 'finance', 'ie', 'bme'], ['se', 'automation', 'electrical', 'energy', 'materials', 'vehicle', 'math', 'physics', 'pharmacy', 'accounting', 'law', 'design', 'fin-eng', 'cybersec']),
  ...buildUM('zju', ['cs', 'ai', 'se', 'automation', 'optoelectronics', 'electrical', 'clinical-med', 'agriculture', 'digital-art', 'design', 'chem-eng', 'materials'], ['ic', 'ee-info', 'robotics', 'mech', 'energy', 'bme', 'math', 'physics', 'chemistry', 'biology', 'pharmacy', 'finance', 'economics', 'accounting', 'law', 'architecture', 'psychology']),
  ...buildUM('ustc', ['physics', 'math', 'cs', 'ai', 'stats', 'chemistry', 'biology', 'ic'], ['ee-info', 'automation', 'cybersec', 'materials', 'fin-eng', 'optoelectronics', 'energy']),
  ...buildUM('nju', ['ai', 'cs', 'se', 'physics', 'math', 'chemistry', 'chinese-lit', 'history', 'biology'], ['ic', 'ee-info', 'stats', 'finance', 'economics', 'accounting', 'law', 'journalism', 'foreign-lang', 'clinical-med', 'materials']),
  ...buildUM('hit', ['aerospace', 'robotics', 'cs', 'automation', 'mech', 'materials', 'civil', 'electrical'], ['ai', 'se', 'ic', 'ee-info', 'telecom', 'cybersec', 'energy', 'vehicle', 'architecture', 'optoelectronics', 'math', 'physics', 'chem-eng']),
  ...buildUM('xjtu', ['electrical', 'energy', 'mech', 'automation', 'ai', 'cs', 'ie', 'materials'], ['ic', 'ee-info', 'telecom', 'robotics', 'bme', 'math', 'physics', 'clinical-med', 'finance', 'economics', 'accounting', 'business-admin', 'law']),

  // 核心 985
  ...buildUM('ruc', ['finance', 'economics', 'law', 'stats', 'accounting', 'journalism', 'intl-politics', 'chinese-lit', 'business-admin'], ['ai', 'cs', 'fin-eng', 'marketing', 'mis', 'history', 'foreign-lang', 'agriculture']),
  ...buildUM('buaa', ['aerospace', 'cs', 'se', 'ai', 'automation', 'robotics', 'ic', 'materials'], ['ee-info', 'telecom', 'cybersec', 'mech', 'energy', 'optoelectronics', 'bme', 'math', 'physics', 'vehicle', 'ie']),
  ...buildUM('bit', ['vehicle', 'optoelectronics', 'cs', 'ai', 'automation', 'aerospace', 'mech'], ['se', 'ic', 'ee-info', 'telecom', 'robotics', 'cybersec', 'materials', 'chem-eng', 'math', 'physics', 'design']),
  ...buildUM('tongji', ['architecture', 'civil', 'design', 'vehicle', 'se', 'ai'], ['cs', 'automation', 'mech', 'materials', 'clinical-med', 'dentistry', 'digital-art', 'supply-chain', 'mis', 'math', 'finance']),
  ...buildUM('nankai', ['math', 'chemistry', 'finance', 'economics', 'history', 'stats', 'fin-eng'], ['cs', 'ai', 'physics', 'biology', 'accounting', 'business-admin', 'supply-chain', 'law', 'chinese-lit', 'foreign-lang', 'clinical-med', 'pharmacy', 'intl-politics']),
  ...buildUM('tju', ['chem-eng', 'optoelectronics', 'architecture', 'electrical', 'automation', 'ie', 'bme'], ['cs', 'se', 'ai', 'ic', 'mech', 'materials', 'energy', 'civil', 'pharmacy', 'mis', 'design']),
  ...buildUM('whu', ['law', 'cs', 'ai', 'cybersec', 'dentistry', 'economics', 'chinese-lit', 'journalism', 'electrical'], ['se', 'ee-info', 'optoelectronics', 'clinical-med', 'finance', 'accounting', 'history', 'math', 'physics', 'chemistry', 'biology', 'mis']),
  ...buildUM('hust', ['optoelectronics', 'mech', 'electrical', 'cs', 'ic', 'clinical-med', 'bme', 'public-health'], ['ai', 'se', 'ee-info', 'telecom', 'cybersec', 'automation', 'energy', 'materials', 'pharmacy', 'nursing', 'journalism', 'architecture', 'supply-chain']),
  ...buildUM('sysu', ['clinical-med', 'dentistry', 'biology', 'finance', 'accounting', 'pharmacy', 'business-admin'], ['cs', 'ai', 'ic', 'ee-info', 'math', 'physics', 'chemistry', 'public-health', 'nursing', 'economics', 'marketing', 'law', 'chinese-lit', 'history', 'intl-politics']),
  ...buildUM('seu', ['telecom', 'ee-info', 'ic', 'architecture', 'bme', 'civil', 'automation', 'cs'], ['ai', 'se', 'cybersec', 'electrical', 'mech', 'energy', 'materials', 'clinical-med', 'public-health', 'design']),
  ...buildUM('uestc', ['ee-info', 'telecom', 'ic', 'cs', 'se', 'ai', 'optoelectronics', 'cybersec'], ['automation', 'robotics', 'bme', 'materials', 'math', 'physics', 'mis']),
  ...buildUM('nwpu', ['aerospace', 'materials', 'mech', 'automation', 'cs', 'ic'], ['ai', 'se', 'ee-info', 'telecom', 'cybersec', 'robotics', 'energy', 'optoelectronics', 'math', 'physics']),
  ...buildUM('nudt', ['cs', 'se', 'ai', 'cybersec', 'ee-info', 'telecom', 'optoelectronics', 'aerospace'], ['ic', 'automation', 'robotics', 'materials', 'math', 'physics']),
  ...buildUM('xmu', ['accounting', 'finance', 'economics', 'stats', 'chemistry', 'biology'], ['law', 'fin-eng', 'business-admin', 'marketing', 'cs', 'ai', 'ic', 'journalism', 'chinese-lit', 'foreign-lang', 'clinical-med']),
  ...buildUM('scu', ['dentistry', 'clinical-med', 'nursing', 'pharmacy', 'bme', 'materials', 'chinese-lit'], ['public-health', 'cs', 'se', 'cybersec', 'chem-eng', 'chemistry', 'biology', 'mech', 'electrical', 'law', 'economics', 'journalism', 'history']),
  ...buildUM('scut', ['architecture', 'chem-eng', 'materials', 'electrical', 'mech', 'vehicle', 'cs'], ['ai', 'se', 'ic', 'ee-info', 'telecom', 'automation', 'design', 'civil', 'finance', 'business-admin', 'supply-chain']),
  ...buildUM('dlut', ['chem-eng', 'mech', 'se', 'civil', 'energy', 'materials'], ['cs', 'ai', 'ic', 'ee-info', 'automation', 'electrical', 'optoelectronics', 'vehicle', 'math', 'physics', 'ie']),
  ...buildUM('sdu', ['math', 'chinese-lit', 'clinical-med', 'dentistry', 'electrical', 'history'], ['cs', 'ai', 'cybersec', 'ic', 'mech', 'materials', 'chemistry', 'pharmacy', 'nursing', 'finance', 'fin-eng', 'economics', 'law']),
  ...buildUM('csu', ['clinical-med', 'dentistry', 'nursing', 'materials', 'cs', 'automation', 'mech'], ['se', 'ai', 'ee-info', 'civil', 'pharmacy', 'public-health', 'math', 'chemistry', 'law', 'business-admin']),
  ...buildUM('bnu', ['education', 'psychology', 'chinese-lit', 'history', 'math', 'stats', 'physics'], ['ai', 'cs', 'chemistry', 'biology', 'economics', 'law', 'foreign-lang', 'digital-art']),
  ...buildUM('ecnu', ['education', 'psychology', 'stats', 'se', 'chinese-lit', 'history'], ['cs', 'ai', 'math', 'physics', 'chemistry', 'biology', 'finance', 'economics', 'design', 'foreign-lang']),
  ...buildUM('cqu', ['electrical', 'architecture', 'mech', 'vehicle', 'civil'], ['cs', 'se', 'ai', 'automation', 'ic', 'energy', 'materials', 'bme', 'law', 'finance', 'design']),
  ...buildUM('jlu', ['vehicle', 'law', 'chemistry', 'mech', 'clinical-med', 'dentistry'], ['cs', 'se', 'ai', 'ee-info', 'materials', 'math', 'physics', 'pharmacy', 'economics', 'finance', 'chinese-lit', 'history']),
  ...buildUM('hnu', ['design', 'chemistry', 'electrical', 'vehicle', 'mech', 'architecture'], ['cs', 'ai', 'ic', 'ee-info', 'civil', 'finance', 'accounting', 'economics', 'stats', 'law', 'journalism']),
  ...buildUM('cau', ['agriculture', 'biology'], ['cs', 'ai', 'vehicle', 'mech', 'electrical', 'economics', 'finance', 'chemistry', 'supply-chain']),
  ...buildUM('lzu', ['chemistry', 'physics', 'biology', 'math', 'agriculture', 'history'], ['cs', 'clinical-med', 'dentistry', 'pharmacy', 'chinese-lit', 'economics', 'law', 'materials']),

  // 行业王牌 211 / 双一流 / 特色强校
  ...buildUM('bupt', ['telecom', 'cs', 'se', 'cybersec', 'ai', 'ee-info', 'digital-art'], ['ic', 'automation', 'optoelectronics', 'mis', 'stats', 'design', 'supply-chain']),
  ...buildUM('xidian', ['ic', 'ee-info', 'telecom', 'cybersec', 'cs', 'ai'], ['se', 'optoelectronics', 'automation', 'mech', 'materials', 'math', 'mis']),
  ...buildUM('shufe', ['finance', 'accounting', 'economics', 'fin-eng', 'stats', 'mis'], ['business-admin', 'marketing', 'law', 'supply-chain', 'cs']),
  ...buildUM('cufe', ['finance', 'accounting', 'economics', 'fin-eng', 'stats'], ['law', 'mis', 'business-admin', 'marketing', 'cs']),
  ...buildUM('uibe', ['finance', 'economics', 'law', 'foreign-lang', 'accounting', 'supply-chain'], ['fin-eng', 'business-admin', 'marketing', 'mis', 'intl-politics']),
  ...buildUM('swufe', ['finance', 'accounting', 'economics', 'fin-eng', 'stats'], ['mis', 'business-admin', 'law', 'marketing', 'cs']),
  ...buildUM('cupl', ['law', 'intl-politics'], ['journalism', 'economics', 'finance', 'business-admin', 'chinese-lit', 'history', 'psychology']),
  ...buildUM('swupl', ['law'], ['journalism', 'intl-politics', 'economics', 'accounting', 'chinese-lit']),
  ...buildUM('pumc', ['clinical-med', 'nursing', 'pharmacy', 'public-health'], ['bme', 'biology']),
  ...buildUM('ccmu', ['clinical-med', 'dentistry', 'pharmacy', 'bme'], ['nursing', 'public-health']),
  ...buildUM('njmu', ['public-health', 'clinical-med', 'dentistry', 'pharmacy'], ['nursing', 'bme']),
  ...buildUM('ncepu', ['electrical', 'energy', 'automation'], ['cs', 'ai', 'ee-info', 'mech', 'mis', 'finance']),
  ...buildUM('nuaa', ['aerospace', 'automation', 'mech', 'electrical', 'cs'], ['ai', 'se', 'ee-info', 'ic', 'robotics', 'materials', 'energy', 'ie']),
  ...buildUM('njust', ['optoelectronics', 'cs', 'ai', 'automation', 'chem-eng', 'mech'], ['se', 'ee-info', 'ic', 'cybersec', 'materials', 'design']),
  ...buildUM('bjtu', ['telecom', 'cs', 'se', 'electrical', 'supply-chain'], ['ai', 'ee-info', 'automation', 'mech', 'civil', 'economics', 'accounting', 'mis']),
  ...buildUM('whut', ['materials', 'vehicle', 'mech', 'design', 'supply-chain'], ['cs', 'se', 'automation', 'ee-info', 'civil', 'chem-eng', 'economics']),
  ...buildUM('njupt', ['telecom', 'ee-info', 'ic', 'cs', 'cybersec', 'optoelectronics'], ['se', 'ai', 'automation', 'mis', 'digital-art']),
  ...buildUM('hdu', ['cs', 'se', 'ee-info', 'cybersec', 'ai', 'accounting'], ['ic', 'telecom', 'automation', 'mis', 'digital-art', 'finance']),
  ...buildUM('shanghaitech', ['cs', 'ai', 'ic', 'biology', 'bme', 'materials', 'physics'], ['ee-info', 'chemistry', 'design', 'digital-art']),
  ...buildUM('sustech', ['cs', 'ai', 'ic', 'fin-eng', 'robotics', 'bme', 'math', 'physics'], ['ee-info', 'materials', 'biology', 'chemistry', 'mech', 'finance']),
  ...buildUM('cuc', ['journalism', 'digital-art', 'design', 'chinese-lit'], ['marketing', 'foreign-lang', 'ai', 'cs']),
  ...buildUM('bfsu', ['foreign-lang', 'intl-politics', 'law'], ['finance', 'journalism', 'economics', 'chinese-lit']),
  ...buildUM('cafa', ['design', 'digital-art', 'architecture'], []),
];

// Curated reality-check notes for notable niche crossover edges
export const NICHE_EDGE_NOTES: Record<string, string> = {
  'astronomy__ai-algo': '多为清北/C9天文硕博凭数理与编程功底转出，普通本科极难直接走通',
  'astronomy__data-scientist': '多为天文数据处理方向硕博跨界转互联网/科技公司，非主流大盘',
  'astronomy__quant': '仅限顶尖名校数理拔尖硕博，全国量化岗位总量极小，切勿当常规出路',
  'physics__quant': '限清北复交中科大等顶尖物理硕博，高度看竞赛/科研与编程能力',
  'physics__ai-algo': '物理硕博转AI计算/大模型偶有成功案例，但不如CS/AI专业直通稳妥',
  'math__quant': '虽是最受量化基金青睐的学科之一，但全国量化岗极少，仅限名校尖子生',
  'cs__quant': '量化开发(QD)偶招顶尖CS竞赛/系统牛人，属极高门槛小众赛道',
  'cs__tech-founder': '极少数有技术壁垒与产品嗅觉的毕业生走通，九死一生不代表大盘',
  'ai__quant': '顶尖AI硕博偶有转量化策略研究，但岗位池远小于科技大厂',
  'ai__tech-founder': '大模型浪潮下少数顶尖实验室硕博创业，高度依赖融资与导师资源',
  'biology__ib-pe-vc': '多为顶尖名校生物博士转医疗行研/医药VC，普通本科极少直接进入',
  'clinical-med__ib-pe-vc': '极少数名校临床硕博转医疗投行/咨询/药企战略，非医院执业主流',
  'ic__ib-pe-vc': '仅限半导体产业工作多年或名校微电子硕博转硬科技一级市场投资',
  'history__game-dev': '仅限少数进入游戏公司做世界观架构/历史文案策划，岗位极少',
  'chinese-lit__game-dev': '仅限少数去游戏大厂做剧情文案/叙事策划，竞争远大于考公教书',
  'philosophy__product-manager': '极少数名校哲学毕业生凭思辨与逻辑转互联网产品，需大量实习铺垫',
  'philosophy__corporate-lawyer': '需跨考法律硕士并通过法考，属于“二次赛道切换”而非本科直通',
  'meteorology__ai-algo': '仅限AI气象大模型方向硕博跨界（如华为盘古/气象预测AI），属极小众方向',
  'law__ib-pe-vc': '多为顶尖政法/五院四系+名校硕博结合CPA/司考转投行IPO或并购',
  'architecture__game-dev': '少数建筑系学生转3A游戏场景/关卡美术设计，需额外精通引擎工具',
  'design__game-dev': '需专门定向准备游戏原画/UI作品集，属于设计大类下的细分转轨',
  'finance__quant': '传统金融本科数理编程深度不够，转量化通常需读金工/数理硕士补课',
  'chemistry__semiconductor-process': '限电化学/材料表面方向硕博进晶圆厂光刻胶/湿法工艺，本科较少',
  'policing__cybersec-eng': '仅限公安院校网络安全与执法细分方向，非普通治安/侦查专业',
};

// Helper for Major -> Career edges (3-tier mainstreamness)
const buildMC = (
  majorId: string,
  mainstream: string[],
  commonPivot: string[] = [],
  nicheCrossover: string[] = []
): MajorCareerEdge[] => [
  ...mainstream.map((careerId) => ({
    majorId,
    careerId,
    strength: '主流直通' as const,
  })),
  ...commonPivot.map((careerId) => ({
    majorId,
    careerId,
    strength: '常见转行' as const,
  })),
  ...nicheCrossover.map((careerId) => ({
    majorId,
    careerId,
    strength: '小众跨界' as const,
    note:
      NICHE_EDGE_NOTES[`${majorId}__${careerId}`] ??
      '少数毕业生凭名校背景、硕博深造或系统跨考走通，非本专业主流大盘',
  })),
];

const MAJOR_CAREER_EDGES_CORE: MajorCareerEdge[] = [
  // 计算机与电子信息
  ...buildMC('cs', ['swe', 'ai-algo', 'frontend-client', 'cybersec-eng', 'bank-fintech'], ['game-dev', 'product-manager', 'data-scientist', 'embedded-eng', 'robotics-ad-eng'], ['quant', 'scientist-prof']),
  ...buildMC('se', ['swe', 'frontend-client', 'game-dev', 'bank-fintech'], ['product-manager', 'cybersec-eng', 'data-scientist'], ['ai-algo']),
  ...buildMC('ai', ['ai-algo', 'robotics-ad-eng', 'data-scientist'], ['swe', 'scientist-prof', 'product-manager'], ['quant', 'med-device-eng']),
  ...buildMC('cybersec', ['cybersec-eng', 'swe', 'bank-fintech'], ['civil-servant', 'embedded-eng'], []),
  ...buildMC('ee-info', ['embedded-eng', 'hardware-eng', 'ic-design'], ['swe', 'med-device-eng', 'robotics-ad-eng', 'optical-eng'], ['power-grid-eng']),
  ...buildMC('ic', ['ic-design', 'semiconductor-process', 'hardware-eng'], ['embedded-eng', 'scientist-prof'], ['ib-pe-vc']),
  ...buildMC('telecom', ['hardware-eng', 'embedded-eng', 'swe'], ['ic-design', 'cybersec-eng', 'product-manager'], []),
  ...buildMC('automation', ['robotics-ad-eng', 'embedded-eng', 'hardware-eng', 'power-grid-eng'], ['ev-battery-eng', 'swe', 'aerospace-eng', 'med-device-eng'], ['ai-algo']),
  ...buildMC('electrical', ['power-grid-eng', 'hardware-eng', 'ev-battery-eng'], ['embedded-eng', 'mech-struct-eng'], ['semiconductor-process']),
  ...buildMC('robotics', ['robotics-ad-eng', 'embedded-eng', 'mech-struct-eng'], ['hardware-eng', 'med-device-eng'], ['ai-algo']),

  // 传统与新工科
  ...buildMC('mech', ['mech-struct-eng', 'ev-battery-eng', 'robotics-ad-eng'], ['med-device-eng', 'aerospace-eng', 'supply-chain-mgr'], ['semiconductor-process', 'ux-id-designer']),
  ...buildMC('vehicle', ['ev-battery-eng', 'mech-struct-eng', 'robotics-ad-eng'], ['embedded-eng', 'supply-chain-mgr'], ['product-manager']),
  ...buildMC('aerospace', ['aerospace-eng', 'mech-struct-eng'], ['robotics-ad-eng', 'embedded-eng', 'hardware-eng'], ['scientist-prof']),
  ...buildMC('energy', ['power-grid-eng', 'ev-battery-eng', 'mech-struct-eng'], ['chem-process-eng', 'civil-servant'], ['aerospace-eng']),
  ...buildMC('materials', ['ev-battery-eng', 'semiconductor-process', 'chem-process-eng'], ['aerospace-eng', 'mech-struct-eng', 'scientist-prof'], []),
  ...buildMC('chem-eng', ['chem-process-eng', 'ev-battery-eng'], ['pharma-rd', 'civil-servant'], ['semiconductor-process']),
  ...buildMC('civil', ['civil-arch-eng', 'civil-servant'], ['supply-chain-mgr', 'mech-struct-eng'], []),
  ...buildMC('architecture', ['civil-arch-eng'], ['ux-id-designer', 'civil-servant'], ['game-dev', 'product-manager']),
  ...buildMC('bme', ['med-device-eng', 'embedded-eng'], ['hardware-eng', 'pharma-rd', 'scientist-prof'], ['ai-algo']),
  ...buildMC('optoelectronics', ['optical-eng', 'hardware-eng', 'semiconductor-process'], ['med-device-eng', 'robotics-ad-eng', 'scientist-prof'], []),
  ...buildMC('ie', ['supply-chain-mgr', 'data-scientist'], ['mgmt-consulting', 'product-manager', 'mech-struct-eng'], []),

  // 理学基础
  ...buildMC('math', ['scientist-prof', 'k12-teacher', 'data-scientist'], ['ai-algo', 'swe', 'bank-fintech'], ['quant', 'mgmt-consulting', 'cybersec-eng']),
  ...buildMC('stats', ['data-scientist', 'bank-fintech'], ['pharma-rd', 'ai-algo', 'civil-servant', 'mgmt-consulting'], ['quant', 'product-manager']),
  ...buildMC('physics', ['scientist-prof', 'semiconductor-process', 'optical-eng', 'k12-teacher'], ['ic-design', 'hardware-eng', 'aerospace-eng'], ['quant', 'ai-algo']),
  ...buildMC('chemistry', ['chem-process-eng', 'ev-battery-eng', 'pharma-rd', 'k12-teacher'], ['scientist-prof', 'agritech-eng'], ['semiconductor-process']),
  ...buildMC('biology', ['pharma-rd', 'scientist-prof', 'agritech-eng'], ['med-device-eng', 'k12-teacher'], ['ib-pe-vc']),
  ...buildMC('psychology', ['k12-teacher', 'ux-researcher', 'scientist-prof'], ['brand-growth', 'civil-servant'], ['product-manager']),

  // 医学
  ...buildMC('clinical-med', ['physician'], ['pharma-rd', 'scientist-prof', 'med-device-eng'], ['ib-pe-vc']),
  ...buildMC('dentistry', ['dentist'], ['med-device-eng'], ['physician']),
  ...buildMC('pharmacy', ['pharma-rd'], ['chem-process-eng', 'civil-servant'], ['physician']),
  ...buildMC('nursing', ['nurse-specialist'], ['pharma-rd', 'civil-servant'], []),
  ...buildMC('public-health', ['civil-servant', 'pharma-rd'], ['data-scientist', 'scientist-prof'], []),

  // 经管
  ...buildMC('finance', ['bank-fintech', 'ib-pe-vc', 'cpa-finance'], ['mgmt-consulting', 'civil-servant', 'brand-growth'], ['quant']),
  ...buildMC('fin-eng', ['quant', 'bank-fintech', 'data-scientist'], ['ib-pe-vc', 'swe'], ['ai-algo']),
  ...buildMC('economics', ['bank-fintech', 'civil-servant', 'ib-pe-vc', 'mgmt-consulting'], ['cpa-finance', 'data-scientist'], ['diplomat-gr', 'scientist-prof']),
  ...buildMC('accounting', ['cpa-finance', 'bank-fintech', 'civil-servant'], ['ib-pe-vc', 'mgmt-consulting'], []),
  ...buildMC('business-admin', ['brand-growth', 'mgmt-consulting'], ['supply-chain-mgr', 'civil-servant', 'product-manager', 'ux-researcher'], []),
  ...buildMC('marketing', ['brand-growth', 'content-creator-pr'], ['product-manager', 'ux-researcher'], ['mgmt-consulting']),
  ...buildMC('supply-chain', ['supply-chain-mgr'], ['mgmt-consulting', 'data-scientist', 'brand-growth'], []),
  ...buildMC('mis', ['product-manager', 'data-scientist', 'bank-fintech'], ['swe', 'supply-chain-mgr', 'mgmt-consulting'], []),

  // 法学/人文/教育/艺术/农学
  ...buildMC('law', ['corporate-lawyer', 'civil-servant'], ['diplomat-gr', 'cpa-finance'], ['ib-pe-vc']),
  ...buildMC('chinese-lit', ['civil-servant', 'k12-teacher', 'content-creator-pr'], ['brand-growth'], ['game-dev', 'ux-researcher']),
  ...buildMC('journalism', ['content-creator-pr', 'brand-growth'], ['civil-servant', 'product-manager'], ['diplomat-gr']),
  ...buildMC('foreign-lang', ['k12-teacher', 'diplomat-gr', 'brand-growth'], ['civil-servant', 'supply-chain-mgr', 'content-creator-pr'], ['corporate-lawyer']),
  ...buildMC('intl-politics', ['civil-servant', 'diplomat-gr'], ['content-creator-pr', 'mgmt-consulting'], ['corporate-lawyer']),
  ...buildMC('history', ['k12-teacher', 'civil-servant', 'scientist-prof'], ['content-creator-pr'], ['game-dev']),
  ...buildMC('education', ['k12-teacher', 'civil-servant'], ['ux-researcher'], ['product-manager']),
  ...buildMC('digital-art', ['ux-id-designer', 'game-dev', 'content-creator-pr'], ['frontend-client'], ['product-manager']),
  ...buildMC('design', ['ux-id-designer'], ['mech-struct-eng', 'brand-growth'], ['product-manager', 'game-dev']),
  ...buildMC('agriculture', ['agritech-eng', 'civil-servant'], ['scientist-prof', 'supply-chain-mgr'], []),
];

// Helper for Career -> Company edges
const buildCC = (
  careerId: string,
  coreCompanies: string[],
  otherCompanies: string[] = []
): CareerCompanyEdge[] => [
  ...coreCompanies.map((companyId) => ({ careerId, companyId, isCoreRole: true })),
  ...otherCompanies.map((companyId) => ({ careerId, companyId, isCoreRole: false })),
];

const CAREER_COMPANY_EDGES_CORE: CareerCompanyEdge[] = [
  // 软件与AI
  ...buildCC('swe', ['google', 'microsoft', 'amazon', 'meta', 'bytedance', 'tencent', 'alibaba', 'huawei', 'meituan', 'xiaomi'], ['apple', 'nvidia', 'tesla', 'openai', 'deepseek', 'morgan-stanley', 'icbc', 'cmb', 'china-mobile', 'state-grid']),
  ...buildCC('ai-algo', ['openai', 'google', 'nvidia', 'deepseek', 'bytedance', 'alibaba', 'tencent', 'huawei', 'meta', 'microsoft'], ['tesla', 'amazon', 'xiaomi', 'meituan', 'quant-funds', 'top-research-labs']),
  ...buildCC('frontend-client', ['apple', 'bytedance', 'tencent', 'alibaba', 'google', 'microsoft', 'xiaomi', 'meituan'], ['meta', 'mihoyo', 'cmb']),
  ...buildCC('cybersec-eng', ['huawei', 'tencent', 'alibaba', 'bytedance', 'microsoft', 'google', 'china-mobile', 'state-grid', 'icbc'], ['gov-ministries', 'apple']),
  ...buildCC('data-scientist', ['bytedance', 'alibaba', 'tencent', 'meituan', 'amazon', 'google', 'meta', 'cmb'], ['microsoft', 'pg', 'mckinsey', 'icbc', 'china-mobile']),
  ...buildCC('product-manager', ['bytedance', 'tencent', 'alibaba', 'apple', 'google', 'microsoft', 'meituan', 'xiaomi', 'openai'], ['amazon', 'meta', 'dji', 'cmb']),
  ...buildCC('game-dev', ['tencent', 'mihoyo', 'nintendo', 'sony', 'microsoft'], ['bytedance', 'nvidia', 'apple']),

  // 硬件与芯片
  ...buildCC('ic-design', ['nvidia', 'apple', 'huawei', 'qualcomm', 'samsung', 'google'], ['tesla', 'xiaomi', 'sony', 'bosch', 'microsoft']),
  ...buildCC('embedded-eng', ['huawei', 'apple', 'dji', 'xiaomi', 'byd', 'tesla', 'bosch', 'unitree'], ['qualcomm', 'mindray', 'siemens', 'crrc', 'casc', 'sony']),
  ...buildCC('hardware-eng', ['apple', 'huawei', 'nvidia', 'qualcomm', 'dji', 'xiaomi', 'samsung', 'sony'], ['tesla', 'byd', 'bosch', 'casc', 'mindray']),
  ...buildCC('robotics-ad-eng', ['tesla', 'dji', 'unitree', 'huawei', 'byd', 'xiaomi', 'google', 'nvidia'], ['bosch', 'meituan', 'amazon', 'top-research-labs']),
  ...buildCC('optical-eng', ['asml', 'sony', 'apple', 'huawei', 'dji', 'meta'], ['mindray', 'xiaomi', 'byd', 'top-research-labs']),
  ...buildCC('semiconductor-process', ['tsmc', 'asml', 'smic', 'samsung'], ['huawei', 'nvidia', 'bosch']),

  // 工程与制造
  ...buildCC('power-grid-eng', ['state-grid', 'huawei', 'siemens', 'tesla', 'catl', 'byd'], ['crrc', 'sinopec']),
  ...buildCC('mech-struct-eng', ['apple', 'dji', 'tesla', 'byd', 'xiaomi', 'bosch', 'siemens', 'unitree', 'asml'], ['crrc', 'huawei', 'mindray', 'comac', 'airbus']),
  ...buildCC('ev-battery-eng', ['catl', 'byd', 'tesla', 'xiaomi', 'bosch'], ['huawei', 'basf', 'wanhua', 'samsung']),
  ...buildCC('aerospace-eng', ['casc', 'comac', 'airbus', 'spacex', 'dji'], ['top-research-labs']),
  ...buildCC('chem-process-eng', ['basf', 'wanhua', 'sinopec', 'catl'], ['tsmc', 'smic', 'wuxi-apptec', 'pg']),
  ...buildCC('civil-arch-eng', ['cscec', 'gov-ministries'], ['crrc', 'sinopec', 'apple']),
  ...buildCC('supply-chain-mgr', ['apple', 'amazon', 'huawei', 'alibaba', 'tesla', 'byd', 'catl', 'pg'], ['xiaomi', 'bosch', 'airbus', 'syngenta-cofco']),

  // 金融与商业
  ...buildCC('ib-pe-vc', ['goldman-sachs', 'morgan-stanley', 'cicc'], ['icbc', 'cmb', 'tencent', 'alibaba']),
  ...buildCC('quant', ['quant-funds', 'goldman-sachs', 'morgan-stanley'], ['deepseek', 'cicc']),
  ...buildCC('mgmt-consulting', ['mckinsey', 'pwc'], ['bytedance', 'tencent', 'alibaba', 'apple', 'pg', 'huawei']),
  ...buildCC('cpa-finance', ['pwc', 'icbc', 'cicc', 'state-grid', 'alibaba', 'huawei'], ['apple', 'pg', 'gov-ministries', 'sinopec', 'cscec']),
  ...buildCC('bank-fintech', ['icbc', 'cmb', 'morgan-stanley', 'goldman-sachs'], ['tencent', 'alibaba', 'cicc']),
  ...buildCC('brand-growth', ['pg', 'bytedance', 'xiaomi', 'apple', 'byd', 'mihoyo', 'alibaba'], ['dji', 'tencent', 'nintendo', 'cmg-media']),

  // 医疗与生命科学
  ...buildCC('physician', ['pumch'], ['pfizer', 'roche', 'top-research-labs']),
  ...buildCC('dentist', ['hxkq'], ['pumch']),
  ...buildCC('pharma-rd', ['pfizer', 'roche', 'wuxi-apptec'], ['pumch', 'top-research-labs', 'google']),
  ...buildCC('med-device-eng', ['mindray', 'siemens', 'roche'], ['apple', 'huawei', 'pumch']),
  ...buildCC('nurse-specialist', ['pumch', 'hxkq'], ['gov-ministries']),

  // 法律与公共事务
  ...buildCC('corporate-lawyer', ['junhe', 'bytedance', 'tencent', 'alibaba', 'huawei', 'apple'], ['goldman-sachs', 'cicc', 'comac', 'gov-ministries']),
  ...buildCC('civil-servant', ['gov-ministries'], ['state-grid', 'china-mobile', 'icbc', 'cmg-media']),
  ...buildCC('diplomat-gr', ['gov-ministries', 'bytedance', 'huawei', 'apple', 'tesla'], ['airbus', 'mckinsey', 'cmg-media', 'syngenta-cofco']),

  // 内容与设计
  ...buildCC('ux-id-designer', ['apple', 'xiaomi', 'mihoyo', 'bytedance', 'tencent', 'dji', 'sony', 'nintendo'], ['google', 'microsoft', 'tesla', 'byd', 'alibaba']),
  ...buildCC('content-creator-pr', ['cmg-media', 'bytedance', 'tencent', 'mihoyo', 'xiaomi', 'apple'], ['pg', 'alibaba', 'huawei']),
  ...buildCC('ux-researcher', ['google', 'microsoft', 'tencent', 'bytedance', 'apple', 'alibaba'], ['pg', 'mckinsey', 'huawei']),

  // 科研与教育
  ...buildCC('scientist-prof', ['top-research-labs', 'google', 'microsoft', 'openai', 'deepseek', 'huawei'], ['nvidia', 'roche', 'pfizer', 'casc']),
  ...buildCC('k12-teacher', ['top-high-schools'], ['gov-ministries', 'top-research-labs']),
  ...buildCC('agritech-eng', ['syngenta-cofco', 'dji', 'gov-ministries'], ['top-research-labs']),
];

export const UNIVERSITY_MAJOR_EDGES: UniversityMajorEdge[] = [
  ...UNIVERSITY_MAJOR_EDGES_CORE,
  ...UNIVERSITY_MAJOR_EDGES_EXTRA,
];

export const MAJOR_CAREER_EDGES: MajorCareerEdge[] = [
  ...MAJOR_CAREER_EDGES_CORE,
  ...MAJOR_CAREER_EDGES_EXTRA,
];

export const CAREER_COMPANY_EDGES: CareerCompanyEdge[] = [
  ...CAREER_COMPANY_EDGES_CORE,
  ...CAREER_COMPANY_EDGES_EXTRA,
];
