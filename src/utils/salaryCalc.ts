/**
 * 北京市税前总包 -> 预估税后到手年薪（万元/年）与折合月到手（万元/月）换算器
 * 口径参考（2025北京标准近似估算）：
 * - 个人五险一金比例约 22.5%（养老8% + 医疗2% + 失业0.5% + 公积金12%），设缴费基数上限约 42.3万/年（个人年缴封顶约 9.5万）
 * - 个税按中国综合所得 7 级超额累进税率（起征点 6 万/年，不含额外专项附加扣除，偏保守估算）
 * 注：双边公积金仍归个人账户所有，此处“税后到手”指实际发到银行卡的现金净额。
 */
export function estimateAfterTaxWan(
  grossWan: number,
  annualSocialCapYuan = 423400
): number {
  if (grossWan <= 0) return 0;
  const grossYuan = grossWan * 10000;
  const cappedBase = Math.min(grossYuan, annualSocialCapYuan);
  const socialAndFund = cappedBase * 0.225;
  const taxable = Math.max(0, grossYuan - socialAndFund - 60000);

  let tax = 0;
  if (taxable <= 36000) {
    tax = taxable * 0.03;
  } else if (taxable <= 144000) {
    tax = taxable * 0.1 - 2520;
  } else if (taxable <= 300000) {
    tax = taxable * 0.2 - 16920;
  } else if (taxable <= 420000) {
    tax = taxable * 0.25 - 31920;
  } else if (taxable <= 660000) {
    tax = taxable * 0.3 - 52920;
  } else if (taxable <= 960000) {
    tax = taxable * 0.35 - 85920;
  } else {
    tax = taxable * 0.45 - 181920;
  }

  const netYuan = Math.max(0, grossYuan - socialAndFund - tax);
  return Math.round((netYuan / 10000) * 10) / 10;
}

export function estimateBeijingAfterTaxWan(grossWan: number): number {
  return estimateAfterTaxWan(grossWan, 423400);
}

export function formatMonthlyFromAnnualWan(annualWan: number): string {
  const monthlyK = (annualWan * 10) / 12; // 千元/月
  if (monthlyK >= 10) {
    return `${(annualWan / 12).toFixed(1)}万/月`;
  }
  return `${Math.round(monthlyK * 1000).toLocaleString()}元/月`;
}
