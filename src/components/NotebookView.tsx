import React, { useRef, useState } from 'react';
import {
  Star,
  StickyNote,
  Download,
  Upload,
  GraduationCap,
  BookOpen,
  Briefcase,
  Building2,
  Trash2,
  ArrowUpRight,
} from 'lucide-react';
import { NodeType, SelectedNode, UserNote } from '../types/graph';
import { parseNodeKey } from '../hooks/useStudyNotebook';
import { getNodeTitle } from '../data/graphEngine';

interface NotebookViewProps {
  favorites: string[];
  notes: Record<string, UserNote>;
  onToggleFavorite: (type: NodeType, id: string) => void;
  onInspectNode: (node: SelectedNode) => void;
  onExportBackup: () => void;
  onImportBackup: (json: string) => boolean;
}

const TYPE_META: Record<
  NodeType,
  { label: string; bg: string; icon: React.ReactNode }
> = {
  university: {
    label: '大学',
    bg: 'bg-indigo-100 text-indigo-700',
    icon: <GraduationCap className="w-3.5 h-3.5" />,
  },
  major: {
    label: '专业',
    bg: 'bg-teal-100 text-teal-700',
    icon: <BookOpen className="w-3.5 h-3.5" />,
  },
  career: {
    label: '职业',
    bg: 'bg-amber-100 text-amber-700',
    icon: <Briefcase className="w-3.5 h-3.5" />,
  },
  company: {
    label: '公司',
    bg: 'bg-rose-100 text-rose-700',
    icon: <Building2 className="w-3.5 h-3.5" />,
  },
};

export const NotebookView: React.FC<NotebookViewProps> = ({
  favorites,
  notes,
  onToggleFavorite,
  onInspectNode,
  onExportBackup,
  onImportBackup,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const parsedFavs = favorites
    .map((k) => ({ key: k, parsed: parseNodeKey(k) }))
    .filter(
      (x): x is { key: string; parsed: { type: NodeType; id: string } } =>
        Boolean(x.parsed)
    );

  const noteEntries = Object.values(notes)
    .map((n) => ({ ...n, parsed: parseNodeKey(n.nodeKey) }))
    .filter(
      (x): x is UserNote & { parsed: { type: NodeType; id: string } } =>
        Boolean(x.parsed)
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportBackup(String(reader.result ?? ''));
      setImportMsg(ok ? '导入成功！收藏与笔记已同步恢复。' : '导入失败，请确认是有效的 JSON 备份文件。');
      setTimeout(() => setImportMsg(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50 p-4 lg:p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Action Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              我的高一探索收藏与思考笔记
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              所有数据保存在当前浏览器本地，家长与孩子也可导出 JSON 文件备份或在不同电脑/平板间同步。
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onExportBackup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5" />
              导出备份 (JSON)
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition"
            >
              <Upload className="w-3.5 h-3.5" />
              导入备份
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>

        {importMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
            {importMsg}
          </div>
        )}

        {/* Favorites Section */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            已收藏的大学 / 专业 / 职业 / 公司 ({parsedFavs.length})
          </h3>
          {parsedFavs.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
              还没有收藏任何节点哦～在图谱中点击任意大学、专业、职业或公司，点击右上角“收藏”即可加入心愿清单！
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {parsedFavs.map(({ key, parsed }) => {
                const meta = TYPE_META[parsed.type];
                return (
                  <div
                    key={key}
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-indigo-300 bg-slate-50/50 flex items-center justify-between gap-2 transition"
                  >
                    <button
                      onClick={() => onInspectNode(parsed)}
                      className="text-left min-w-0 flex-1"
                    >
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold mb-1 ${meta.bg}`}
                      >
                        {meta.icon}
                        {meta.label}
                      </span>
                      <div className="text-sm font-bold text-slate-900 truncate flex items-center gap-1">
                        {getNodeTitle(parsed.type, parsed.id)}
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </div>
                    </button>
                    <button
                      onClick={() => onToggleFavorite(parsed.type, parsed.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      title="移出收藏"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Notes Section */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
            <StickyNote className="w-4 h-4 text-indigo-600" />
            个人探索笔记 ({noteEntries.length})
          </h3>
          {noteEntries.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
              还没有写过笔记～点击任意节点的详情抽屉底部即可随手记下你的思考与选科心得。
            </div>
          ) : (
            <div className="space-y-3">
              {noteEntries.map((item) => {
                const meta = TYPE_META[item.parsed.type];
                return (
                  <button
                    key={item.nodeKey}
                    onClick={() => onInspectNode(item.parsed)}
                    className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/20 transition"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold ${meta.bg}`}
                        >
                          {meta.icon}
                          {meta.label}
                        </span>
                        <span className="text-sm font-bold text-slate-900">
                          {getNodeTitle(item.parsed.type, item.parsed.id)}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        更新于 {new Date(item.updatedAt).toLocaleString('zh-CN')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {item.note}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
