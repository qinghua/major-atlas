import { useState, useEffect, useCallback } from 'react';
import {
  ABZPlan,
  ABZSlot,
  ABZSlotKey,
  CheapTestOutcome,
  CheapTestRecord,
  NodeType,
  TrendSignal,
  UserNote,
} from '../types/graph';

const STORAGE_KEY_FAVS = 'gaokao_atlas_favorites_v1';
const STORAGE_KEY_NOTES = 'gaokao_atlas_notes_v1';
const STORAGE_KEY_SIGNALS = 'gaokao_atlas_custom_signals_v1';
const STORAGE_KEY_TESTS = 'gaokao_atlas_cheap_tests_v1';
const STORAGE_KEY_ABZ = 'gaokao_atlas_abz_plan_v1';

export const EMPTY_ABZ_PLAN: ABZPlan = {
  planA: {
    headline: '',
    universityIds: [],
    majorIds: [],
    careerIds: [],
    companyIds: [],
    triggerNote: '',
  },
  planB: {
    headline: '',
    universityIds: [],
    majorIds: [],
    careerIds: [],
    companyIds: [],
    triggerNote: '',
  },
  planZ: {
    headline: '',
    universityIds: [],
    majorIds: [],
    careerIds: [],
    companyIds: [],
    triggerNote: '',
  },
};

export interface ABZPreset {
  id: string;
  name: string;
  desc: string;
  plan: ABZPlan;
}

export const ABZ_PRESETS: ABZPreset[] = [
  {
    id: 'beijing-sci-hardtech',
    name: '北京高一理科·硬核科技范例',
    desc: '物+化主线：冲清北/华五 AI 算法，备选北航北理电子/芯片，兜底电网与北京优势211',
    plan: {
      planA: {
        headline: '冲刺顶尖 985 + 计算机 / AI 算法主线',
        universityIds: ['tsinghua', 'pku', 'sjtu', 'zju'],
        majorIds: ['cs', 'ai', 'math'],
        careerIds: ['ai-algo', 'swe', 'robotics-ad-eng'],
        companyIds: ['nvidia', 'bytedance', 'deepseek', 'huawei'],
        triggerNote:
          '前提假设：高二数理稳定在年级前列，周末做完 Python 与 AI 小实验后确认真的享受写代码和数学推理。',
      },
      planB: {
        headline: '北京理工强校 + 软硬结合（电子 / 芯片 / 机器人）',
        universityIds: ['buaa', 'bit', 'bupt', 'ustb'],
        majorIds: ['ee-info', 'automation', 'ic', 'instrumentation'],
        careerIds: ['ic-design', 'embedded-eng', 'hardware-eng'],
        companyIds: ['huawei', 'naura', 'li-auto', 'xiaomi'],
        triggerNote:
          '切换条件：若不想卷纯软件年龄焦虑、或分数落在 640–665 区间，优先选“进可写代码、退可做硬件/芯片”的高资本工科。',
      },
      planZ: {
        headline: '稳妥兜底安全网（北京本地 211 / 电力能源央企）',
        universityIds: ['bjut', 'ncepu', 'bjtu'],
        majorIds: ['electrical', 'energy', 'cybersec'],
        careerIds: ['power-grid-eng', 'cybersec-eng', 'civil-servant'],
        companyIds: ['state-grid', 'cgn-cnnc', 'china-mobile'],
        triggerNote:
          '安全兜底：即便高考发挥失常或未来科技大厂遇冷，仍靠国家电网/央企硬核刚需与北京本地资源稳住高质量生活底线。',
      },
    },
  },
  {
    id: 'beijing-sci-biomed',
    name: '北京高一理科·医工交叉范例',
    desc: '物+化+生主线：冲顶尖临床/生医工，备选医疗器械与AI制药，兜底眼科/口腔稳健执业',
    plan: {
      planA: {
        headline: '冲刺顶尖医学殿堂 / AI 制药与生物信息前沿',
        universityIds: ['pku', 'tsinghua', 'pumc', 'fudan'],
        majorIds: ['clinical-med', 'bioinformatics', 'bme'],
        careerIds: ['physician', 'bioinfo-scientist', 'med-device-eng'],
        companyIds: ['pumch', 'united-imaging', 'beigene-hengrui'],
        triggerNote:
          '核心验证：先看 2 集《人间世》并体验 NCBI 基因序列试水任务，确认自己更偏爱“穿白大褂救人”还是“用工程算法做医疗装备”。',
      },
      planB: {
        headline: '零夜班/高性价比医疗执业 + 高端医疗硬件',
        universityIds: ['ccmu', 'scu', 'sjtu', 'buaa'],
        majorIds: ['dentistry', 'optometry', 'med-imaging', 'bme'],
        careerIds: ['dentist', 'ophthalmologist', 'anesthesia-imaging-doc'],
        companyIds: ['aier-tongren', 'hxkq', 'mindray'],
        triggerNote:
          '切换条件：若评估后无法接受临床内外科高强度夜班和 10 年超长规培，及时切向口腔、5 年制眼视光或医疗器械工程。',
      },
      planZ: {
        headline: '稳健医药合规 / 药企临床试验与公卫体系',
        universityIds: ['ccmu', 'cpu', 'bucm'],
        majorIds: ['pharmacy', 'public-health', 'vet-med'],
        careerIds: ['pharma-rd', 'vet-doctor', 'civil-servant'],
        companyIds: ['novartis-eli-lilly', 'wuxi-apptec', 'newruipeng-pet'],
        triggerNote:
          '安全兜底：老龄化与宠物经济带来长期刚需，作息相对温和、进可去外企药企研发注册，退可考药监/疾控体制。',
      },
    },
  },
  {
    id: 'balanced-biz-law',
    name: '文理均衡·商科法政高资本范例',
    desc: '冲顶尖金融工程/法学红圈，备选 CPA 会计/跨境税务，兜底央国企财务与选调生',
    plan: {
      planA: {
        headline: '冲刺清北人复 + 量化金融 / 涉外商业法学',
        universityIds: ['pku', 'ruc', 'fudan', 'cupl'],
        majorIds: ['fin-eng', 'law', 'economics'],
        careerIds: ['quant', 'corporate-lawyer', 'mgmt-consulting'],
        companyIds: ['goldman-sachs', 'junhe', 'mckinsey', 'citic-sec'],
        triggerNote:
          '核心验证：精读 1 份法院判决书并拆解 1 家上市公司财报，确认既扛得住高强度商业博弈又具备顶尖院校冲刺分数。',
      },
      planB: {
        headline: '硬资格证护城河（CPA 会计 / 跨境税务 / 精算）',
        universityIds: ['cufe', 'uibe', 'shufe', 'xmu'],
        majorIds: ['accounting', 'tax-fiscal', 'actuarial', 'mis'],
        careerIds: ['cpa-finance', 'tax-specialist', 'actuary'],
        companyIds: ['pwc', 'pingan-aia', 'king-wood', 'cmb'],
        triggerNote:
          '切换条件：金融纯销售岗内卷加剧时，坚决押注 CPA、精算师、法考等跨行业通用硬资格证，不被单一行业周期锁死。',
      },
      planZ: {
        headline: '体制内财税法务 + 出海品牌增长实用技能',
        universityIds: ['cufe', 'uibe', 'bjut'],
        majorIds: ['tax-fiscal', 'chinese-lit', 'intl-trade'],
        careerIds: ['civil-servant', 'bank-fintech', 'crossborder-trade'],
        companyIds: ['gov-ministries', 'icbc', 'jd'],
        triggerNote:
          '安全兜底：财税/法学/汉语言拥有最宽的公务员与央国企招录口径，叠加跨境电商与数据分析则兼顾市场化退路。',
      },
    },
  },
];

export function makeNodeKey(type: NodeType, id: string): string {
  return `${type}:${id}`;
}

export function parseNodeKey(key: string): { type: NodeType; id: string } | null {
  const idx = key.indexOf(':');
  if (idx === -1) return null;
  const type = key.slice(0, idx) as NodeType;
  const id = key.slice(idx + 1);
  if (!['university', 'major', 'career', 'company'].includes(type)) return null;
  return { type, id };
}

function getSlotArrayField(type: NodeType): keyof Pick<
  ABZSlot,
  'universityIds' | 'majorIds' | 'careerIds' | 'companyIds'
> {
  if (type === 'university') return 'universityIds';
  if (type === 'major') return 'majorIds';
  if (type === 'career') return 'careerIds';
  return 'companyIds';
}

export function useStudyNotebook() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_FAVS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [notes, setNotes] = useState<Record<string, UserNote>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_NOTES);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [customSignals, setCustomSignals] = useState<TrendSignal[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SIGNALS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [cheapTests, setCheapTests] = useState<Record<string, CheapTestRecord>>(
    () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_TESTS);
        return raw ? JSON.parse(raw) : {};
      } catch {
        return {};
      }
    }
  );

  const [abzPlan, setAbzPlan] = useState<ABZPlan>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ABZ);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.planA && parsed?.planB && parsed?.planZ) {
          return parsed;
        }
      }
      return EMPTY_ABZ_PLAN;
    } catch {
      return EMPTY_ABZ_PLAN;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FAVS, JSON.stringify(favorites));
    } catch {
      // ignore quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(notes));
    } catch {
      // ignore quota errors
    }
  }, [notes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SIGNALS, JSON.stringify(customSignals));
    } catch {
      // ignore quota errors
    }
  }, [customSignals]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TESTS, JSON.stringify(cheapTests));
    } catch {
      // ignore quota errors
    }
  }, [cheapTests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ABZ, JSON.stringify(abzPlan));
    } catch {
      // ignore quota errors
    }
  }, [abzPlan]);

  const isFavorite = useCallback(
    (type: NodeType, id: string) => favorites.includes(makeNodeKey(type, id)),
    [favorites]
  );

  const toggleFavorite = useCallback((type: NodeType, id: string) => {
    const key = makeNodeKey(type, id);
    setFavorites((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [key, ...prev]
    );
  }, []);

  const getNote = useCallback(
    (type: NodeType, id: string) => notes[makeNodeKey(type, id)]?.note ?? '',
    [notes]
  );

  const saveNote = useCallback((type: NodeType, id: string, text: string) => {
    const key = makeNodeKey(type, id);
    setNotes((prev) => {
      const trimmed = text.trim();
      if (!trimmed) {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      }
      return {
        ...prev,
        [key]: {
          nodeKey: key,
          note: text,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const addCustomSignal = useCallback(
    (signal: Omit<TrendSignal, 'id' | 'isCustom'>) => {
      const entry: TrendSignal = {
        ...signal,
        id: `custom-${Date.now()}`,
        isCustom: true,
      };
      setCustomSignals((prev) => [entry, ...prev]);
    },
    []
  );

  const deleteCustomSignal = useCallback((id: string) => {
    setCustomSignals((prev) => prev.filter((s) => s.id !== id));
  }, []);

  // === Cheap Tests Tracker ===
  const getCheapTestRecord = useCallback(
    (type: 'major' | 'career', id: string): CheapTestRecord | undefined =>
      cheapTests[makeNodeKey(type, id)],
    [cheapTests]
  );

  const setCheapTestOutcome = useCallback(
    (type: 'major' | 'career', id: string, outcome: CheapTestOutcome | null) => {
      const key = makeNodeKey(type, id);
      setCheapTests((prev) => {
        if (!outcome) {
          const copy = { ...prev };
          delete copy[key];
          return copy;
        }
        return {
          ...prev,
          [key]: {
            nodeKey: key,
            outcome,
            reflection: prev[key]?.reflection ?? '',
            updatedAt: new Date().toISOString(),
          },
        };
      });
    },
    []
  );

  const saveCheapTestReflection = useCallback(
    (type: 'major' | 'career', id: string, reflection: string) => {
      const key = makeNodeKey(type, id);
      setCheapTests((prev) => {
        const existing = prev[key];
        return {
          ...prev,
          [key]: {
            nodeKey: key,
            outcome: existing?.outcome ?? 'todo',
            reflection,
            updatedAt: new Date().toISOString(),
          },
        };
      });
    },
    []
  );

  // === A/B/Z Plan Canvas ===
  const updateAbzSlot = useCallback(
    (slotKey: ABZSlotKey, patch: Partial<ABZSlot>) => {
      setAbzPlan((prev) => ({
        ...prev,
        [slotKey]: {
          ...prev[slotKey],
          ...patch,
        },
        updatedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const isNodeInAbzSlot = useCallback(
    (slotKey: ABZSlotKey, type: NodeType, id: string): boolean => {
      const field = getSlotArrayField(type);
      return abzPlan[slotKey][field].includes(id);
    },
    [abzPlan]
  );

  const toggleNodeInAbzSlot = useCallback(
    (slotKey: ABZSlotKey, type: NodeType, id: string) => {
      const field = getSlotArrayField(type);
      setAbzPlan((prev) => {
        const curr = prev[slotKey][field];
        const next = curr.includes(id)
          ? curr.filter((x) => x !== id)
          : [...curr, id];
        return {
          ...prev,
          [slotKey]: {
            ...prev[slotKey],
            [field]: next,
          },
          updatedAt: new Date().toISOString(),
        };
      });
    },
    []
  );

  const applyAbzPreset = useCallback((preset: ABZPreset) => {
    setAbzPlan({
      ...preset.plan,
      updatedAt: new Date().toISOString(),
    });
  }, []);

  const resetAbzPlan = useCallback(() => {
    setAbzPlan(EMPTY_ABZ_PLAN);
  }, []);

  // === JSON Backup & Restore (v3, backward-compatible with v1/v2) ===
  const exportBackup = useCallback(() => {
    const payload = {
      version: 3,
      exportedAt: new Date().toISOString(),
      favorites,
      notes,
      customSignals,
      cheapTests,
      abzPlan,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `未来路径图谱-我的高一规划与ABZ备份-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [favorites, notes, customSignals, cheapTests, abzPlan]);

  const importBackup = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      if (Array.isArray(parsed.favorites)) {
        setFavorites(parsed.favorites);
      }
      if (parsed.notes && typeof parsed.notes === 'object') {
        setNotes(parsed.notes);
      }
      if (Array.isArray(parsed.customSignals)) {
        setCustomSignals(parsed.customSignals);
      }
      if (parsed.cheapTests && typeof parsed.cheapTests === 'object') {
        setCheapTests(parsed.cheapTests);
      }
      if (parsed.abzPlan?.planA && parsed.abzPlan?.planB && parsed.abzPlan?.planZ) {
        setAbzPlan(parsed.abzPlan);
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    favorites,
    notes,
    customSignals,
    cheapTests,
    abzPlan,
    isFavorite,
    toggleFavorite,
    getNote,
    saveNote,
    addCustomSignal,
    deleteCustomSignal,
    getCheapTestRecord,
    setCheapTestOutcome,
    saveCheapTestReflection,
    updateAbzSlot,
    isNodeInAbzSlot,
    toggleNodeInAbzSlot,
    applyAbzPreset,
    resetAbzPlan,
    exportBackup,
    importBackup,
  };
}
