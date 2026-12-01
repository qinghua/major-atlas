import { getOfficialScoreLookupUrl } from './beijingGaokaoData';

export interface UniversityAdmissionPortal {
  /** Official undergraduate admissions portal (.edu.cn / official domain) */
  url: string;
  /** Optional second campus portal for dual-campus universities (e.g. CUP/CUG/CUMT) */
  secondaryUrl?: string;
  secondaryLabel?: string;
  /** Optional short lookup tip shown under the buttons */
  note?: string;
}

/**
 * 110 所覆盖高校官方「本科招生网」直达地址（全部对应各校官方本科招生门户，2025/2026 历年分省分专业分数线均由此第一手发布）
 */
export const UNIVERSITY_ADMISSION_PORTALS: Record<
  string,
  UniversityAdmissionPortal
> = {
  // === C9 & 顶尖综合 ===
  tsinghua: {
    url: 'https://join-tsinghua.edu.cn/',
    note: '进入后点「历年分数 / 招生动态」查看分省分数线与招生大类',
  },
  pku: {
    url: 'https://bkzs.pku.edu.cn/',
    note: '北大本科招生网（含校本部与医学部历年分省录取信息）',
  },
  fudan: {
    url: 'https://ao.fudan.edu.cn/',
    note: '复旦本科招生网（含复旦上海医学院分省分专业录取数据）',
  },
  sjtu: {
    url: 'https://admissions.sjtu.edu.cn/',
    note: '上交大本科招生网（含交大医学院分省录取数据）',
  },
  zju: {
    url: 'https://zdzsc.zju.edu.cn/',
    note: '浙大本科招生网，进入「历年分数」可按省份查专业/大类线',
  },
  ustc: { url: 'https://zsb.ustc.edu.cn/' },
  nju: { url: 'https://bkzs.nju.edu.cn/' },
  hit: {
    url: 'https://zsb.hit.edu.cn/',
    note: '含校本部、威海校区、深圳校区历年分省分专业录取分',
  },
  xjtu: { url: 'https://zs.xjtu.edu.cn/' },
  ruc: { url: 'https://rdzs.ruc.edu.cn/' },

  // === 核心 985 ===
  buaa: { url: 'https://zs.buaa.edu.cn/' },
  bit: { url: 'https://admission.bit.edu.cn/' },
  tongji: { url: 'https://bkzs.tongji.edu.cn/' },
  nankai: { url: 'https://zsb.nankai.edu.cn/' },
  tju: { url: 'https://zs.tju.edu.cn/' },
  whu: { url: 'https://aoff.whu.edu.cn/' },
  hust: { url: 'https://zsb.hust.edu.cn/' },
  sysu: { url: 'https://admission.sysu.edu.cn/' },
  seu: { url: 'https://zsb.seu.edu.cn/' },
  uestc: { url: 'https://zs.uestc.edu.cn/' },
  nwpu: { url: 'https://zsb.nwpu.edu.cn/' },
  nudt: {
    url: 'https://www.nudt.edu.cn/bkzs/',
    note: '含生长军官本科与无军籍地方本科生分省录取分数线',
  },
  xmu: { url: 'https://bkzs.xmu.edu.cn/' },
  scu: { url: 'https://zs.scu.edu.cn/' },
  scut: { url: 'https://admission.scut.edu.cn/' },
  dlut: { url: 'https://zs.dlut.edu.cn/' },
  sdu: {
    url: 'https://www.bkzs.sdu.edu.cn/',
    note: '含济南/青岛主校区与威海校区分省分专业录取数据',
  },
  csu: { url: 'https://zhaosheng.csu.edu.cn/' },
  bnu: {
    url: 'https://admission.bnu.edu.cn/',
    note: '含北京校区与珠海校区分省录取分数查询',
  },
  ecnu: { url: 'https://zsb.ecnu.edu.cn/' },
  cqu: { url: 'https://zhaosheng.cqu.edu.cn/' },
  jlu: { url: 'https://zhaosheng.jlu.edu.cn/' },
  hnu: { url: 'https://admi.hnu.edu.cn/' },
  cau: { url: 'https://bkzs.cau.edu.cn/' },
  lzu: { url: 'https://zsb.lzu.edu.cn/' },
  neu: { url: 'https://zs.neu.edu.cn/' },
  ouc: { url: 'https://bkzs.ouc.edu.cn/' },
  nwafu: { url: 'https://zsb.nwafu.edu.cn/' },
  muc: { url: 'https://zb.muc.edu.cn/' },

  // === 顶尖行业 211 / 双一流 / 特色名校 ===
  bupt: { url: 'https://zs.bupt.edu.cn/' },
  xidian: { url: 'https://zsb.xidian.edu.cn/' },
  shufe: { url: 'https://zs.shufe.edu.cn/' },
  cufe: { url: 'https://zsb.cufe.edu.cn/' },
  uibe: { url: 'https://zhaosheng.uibe.edu.cn/' },
  swufe: { url: 'https://zb.swufe.edu.cn/' },
  cupl: { url: 'https://zs.cupl.edu.cn/' },
  swupl: { url: 'https://xzzs.swupl.edu.cn/' },
  pumc: {
    url: 'https://mdadmission.pumc.edu.cn/mdweb',
    secondaryUrl: 'https://join-tsinghua.edu.cn/',
    secondaryLabel: '清华招生网(协和八年制)',
    note: '临床医学(八年制)纳入清华大学招生计划，护理/试点班在协和招生网查询',
  },
  ccmu: { url: 'https://zhsh.ccmu.edu.cn/' },
  njmu: { url: 'https://zs.njmu.edu.cn/' },
  ncepu: {
    url: 'https://goto.ncepu.edu.cn/',
    note: '含北京校部与保定校区分省分专业录取数据',
  },
  nuaa: { url: 'https://zs.nuaa.edu.cn/' },
  njust: { url: 'https://zsb.njust.edu.cn/' },
  bjtu: { url: 'https://zs.bjtu.edu.cn/' },
  whut: { url: 'https://zs.whut.edu.cn/' },
  njupt: { url: 'https://zs.njupt.edu.cn/' },
  hdu: { url: 'https://zhaosheng.hdu.edu.cn/' },
  shanghaitech: {
    url: 'https://admission.shanghaitech.edu.cn/',
    note: '实行“校园开放日综合评价+高考”录取模式，建议结合简章查看',
  },
  sustech: {
    url: 'https://zs.sustech.edu.cn/',
    note: '实行“631”综合评价录取模式，需提前报名参加校测',
  },
  cuc: { url: 'https://zhaosheng.cuc.edu.cn/' },
  bfsu: { url: 'https://joinus.bfsu.edu.cn/' },
  cafa: { url: 'https://zsw.cafa.edu.cn/' },

  // === 扩展 52 所 211 / 双一流 / 新型研究型 ===
  hrbeu: { url: 'https://zsb.hrbeu.edu.cn/' },
  ecust: { url: 'https://zsb.ecust.edu.cn/' },
  ustb: { url: 'https://zhaosheng.ustb.edu.cn/' },
  buct: { url: 'https://goto.buct.edu.cn/' },
  hhu: { url: 'https://zsw.hhu.edu.cn/' },
  swjtu: { url: 'https://zhaosheng.swjtu.edu.cn/' },
  hfut: { url: 'https://bkzs.hfut.edu.cn/' },
  suda: { url: 'https://zsb.suda.edu.cn/' },
  dhu: { url: 'https://zs.dhu.edu.cn/' },
  jiangnan: { url: 'https://admission.jiangnan.edu.cn/' },
  cup: {
    url: 'https://bkzs.cup.edu.cn/',
    secondaryUrl: 'https://bkzs.upc.edu.cn/',
    secondaryLabel: '华东招生网',
    note: '北京与华东为两所独立招生高校，注意分别查询',
  },
  cug: {
    url: 'https://zhaosheng.cug.edu.cn/',
    secondaryUrl: 'https://zb.cugb.edu.cn/',
    secondaryLabel: '北京招生网',
    note: '武汉与北京为两所独立招生高校，注意分别查询',
  },
  cumt: {
    url: 'https://zs.cumt.edu.cn/',
    secondaryUrl: 'https://zb.cumtb.edu.cn/',
    secondaryLabel: '北京招生网',
    note: '徐州与北京为两所独立招生高校，注意分别查询',
  },
  dlmu: { url: 'https://bkzs.dlmu.edu.cn/' },
  chd: { url: 'https://zsb.chd.edu.cn/' },
  shu: { url: 'https://bkzsw.shu.edu.cn/' },
  fzu: { url: 'https://zsks.fzu.edu.cn/' },
  jnu: { url: 'https://zsb.jnu.edu.cn/' },
  szu: { url: 'https://zsb.szu.edu.cn/' },
  ecupl: { url: 'https://zsb.ecupl.edu.cn/' },
  zuel: { url: 'https://bkzs.zuel.edu.cn/' },
  dufe: { url: 'https://zs.dufe.edu.cn/' },
  sisu: { url: 'https://zhaoban.shisu.edu.cn/' },
  cfau: { url: 'https://zhsh.cfau.edu.cn/' },
  ppsuc: { url: 'https://join.ppsuc.edu.cn/' },
  bsu: { url: 'https://zs.bsu.edu.cn/' },
  caa: { url: 'https://zb.caa.edu.cn/' },
  bfa: { url: 'https://zs.bfa.edu.cn/' },
  cpu: { url: 'https://zb.cpu.edu.cn/' },
  bucm: { url: 'https://zhb.bucm.edu.cn/' },
  smu: { url: 'https://zsb.smu.edu.cn/' },
  wmu: { url: 'https://zhaosheng.wmu.edu.cn/' },
  cmu: { url: 'https://zs.cmu.edu.cn/' },
  cqmu: { url: 'https://bzkzs.cqmu.edu.cn/' },
  ccnu: { url: 'https://zs.ccnu.edu.cn/' },
  nenu: { url: 'https://zsb.nenu.edu.cn/' },
  snnu: { url: 'https://zsb.snnu.edu.cn/' },
  swu: { url: 'https://bkzsw.swu.edu.cn/' },
  njnu: { url: 'https://bkzs.njnu.edu.cn/' },
  scnu: { url: 'https://zsb.scnu.edu.cn/' },
  njau: { url: 'https://zs.njau.edu.cn/' },
  hzau: { url: 'https://zs.hzau.edu.cn/' },
  bjfu: { url: 'https://zsb.bjfu.edu.cn/' },
  nuist: { url: 'https://zs.nuist.edu.cn/' },
  zzu: { url: 'https://ao.zzu.edu.cn/' },
  cuhksz: {
    url: 'https://admissions.cuhk.edu.cn/',
    note: '含普通高考提前批与综合评价两种招生方式，可按省查询',
  },
  westlake: {
    url: 'https://undergraduate.westlake.edu.cn/',
    note: '西湖大学创新班/综合评价及普通批录取政策请以官网当年简章为准',
  },
  bjut: { url: 'https://admissions.bjut.edu.cn/' },
};

export function getUniversityAdmissionPortal(
  uniId: string,
  uniName: string
): UniversityAdmissionPortal {
  return (
    UNIVERSITY_ADMISSION_PORTALS[uniId] ?? {
      url: getOfficialScoreLookupUrl(uniName),
    }
  );
}

export type ScoreQueryYear = '2025' | '2026';

/**
 * 构造「年份 + 省份 + 高校 + 可选专业」的一键精准查分搜索链接（直达权威汇总与官网公告）
 */
export function getMajorScoreSearchUrl(params: {
  provinceName: string;
  universityName: string;
  majorName?: string;
  year: ScoreQueryYear;
}): string {
  const parts = [
    params.year,
    params.provinceName,
    params.universityName,
    params.majorName ? params.majorName : '各专业',
    '录取分数线 位次',
  ];
  return `https://www.baidu.com/s?wd=${encodeURIComponent(parts.join(' '))}`;
}
