import { GradeStage } from '../types/graph';

export interface GradeStageProfile {
  id: GradeStage;
  label: string;
  shortLabel: string;
  badgeText: string;
  bannerTitle: string;
  bannerTip: string;
  hideGaokaoInputs: boolean; // 大学/求职阶段自动隐藏高考选科与压线分
  collapseCheapTestByDefault: boolean; // 高三阶段默认折叠耗时的周末试水任务
  prioritizeAdmissionAndTraps: boolean; // 高二/高三突出位次冲稳保、分差与劝退真相
  prioritizeCareerAndCapital: boolean; // 大学阶段突出职业资本、转行路径与102家企业实况
  defaultCompareSubTab: 'university' | 'major' | 'career';
}

export const GRADE_STAGE_LIST: GradeStageProfile[] = [
  {
    id: 'middle',
    label: '初中启蒙探索',
    shortLabel: '初中',
    badgeText: '初中启蒙 · 兴趣探索',
    bannerTitle: '初中阶段建议：先打开眼界，别过早焦虑分数线',
    bannerTip:
      '多用「目标倒推」从孩子感兴趣的公司/职业往回看，挑 2–3 个「低成本试错实验」在寒暑假动手体验，提前理解高中“物+化”选科对未来方向的影响。',
    hideGaokaoInputs: false,
    collapseCheapTestByDefault: false,
    prioritizeAdmissionAndTraps: false,
    prioritizeCareerAndCapital: false,
    defaultCompareSubTab: 'major',
  },
  {
    id: 'g1',
    label: '高一选科规划',
    shortLabel: '高一',
    badgeText: '高一选科 · 全景探索',
    bannerTitle: '高一黄金窗口：定好选科底盘 + 做周末试错 + 搭出 A/B/Z 雏形',
    bannerTip:
      '核心盯紧「新高考选科覆盖率」（理工/医学基本要求物+化），同时别盲目追热点——利用详情页的「职业资本」与「周末低成本试错实验」排除滤镜。',
    hideGaokaoInputs: false,
    collapseCheapTestByDefault: false,
    prioritizeAdmissionAndTraps: false,
    prioritizeCareerAndCapital: false,
    defaultCompareSubTab: 'major',
  },
  {
    id: 'g2',
    label: '高二定位冲刺',
    shortLabel: '高二',
    badgeText: '高二定位 · 梯队锚定',
    bannerTitle: '高二关键期：锁定已选科目，用模考位次框出 8–10 所目标梯度校',
    bannerTip:
      '先在上方选中孩子已定的 3 科过滤不可报专业，再输入期中/期末模拟分测算本省「冲/稳/保」，重点用「横向对比」深挖目标大学的学风、保研率与专业分差。',
    hideGaokaoInputs: false,
    collapseCheapTestByDefault: false,
    prioritizeAdmissionAndTraps: true,
    prioritizeCareerAndCapital: false,
    defaultCompareSubTab: 'university',
  },
  {
    id: 'g3',
    label: '高三冲刺与志愿',
    shortLabel: '高三',
    badgeText: '高三志愿 · 冲稳保避坑',
    bannerTitle: '高三志愿实战：一切以「本省位次 + 防调剂 + 专业劝退真相」为核心',
    bannerTip:
      '已为您自动折叠耗时的周末试错任务，并突出每所高校的「冲稳保定位」「校内分差暗雷」及专业「劝退真相」；建议用「A/B/Z 画布」拉齐冲/稳/保志愿底牌。',
    hideGaokaoInputs: false,
    collapseCheapTestByDefault: true,
    prioritizeAdmissionAndTraps: true,
    prioritizeCareerAndCapital: false,
    defaultCompareSubTab: 'university',
  },
  {
    id: 'college',
    label: '大学 / 考研与求职',
    shortLabel: '大学/求职',
    badgeText: '大学求职 · 职业资本',
    bannerTitle: '大学与求职模式：已隐藏高考选科条，聚焦「职业资本 · 转行路径 · 102家企业实况」',
    bannerTip:
      '重点查看每个专业/职业的「主流直通 vs 常见转行」路径、「职业资本与退路宽度」、「税后薪资曲线」及 102 家企业的「校招硬门槛 / WLB / 真实槽点」。',
    hideGaokaoInputs: true,
    collapseCheapTestByDefault: false,
    prioritizeAdmissionAndTraps: false,
    prioritizeCareerAndCapital: true,
    defaultCompareSubTab: 'career',
  },
];

export const GRADE_STAGE_MAP: Record<GradeStage, GradeStageProfile> =
  GRADE_STAGE_LIST.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {} as Record<GradeStage, GradeStageProfile>);
