import { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  AlertCircle,
  Search,
  ListTodo,
} from 'lucide-react';
import { itemsApi, ApiError, type Item } from '@/lib/api';
import UploadArea from './UploadArea';

interface ItemsPanelProps {
  onClose: () => void;
}

const STATUS_OPTIONS = ['ativo', 'inativo', 'pendente'];

export default function ItemsPanel({ onClose }: ItemsPanelProps) {
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const [editing, setEditing] = useState<Item | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [form, setForm] = useState({ titulo: '', descricao: '', status: 'ativo' });

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await itemsApi.list();
      setItems(data.itens || []);
      setTotal(data.total ?? (data.itens || []).length);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Não foi possível conectar ao servidor.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const openCreate = () => {
    setEditing(null);
    setForm({ titulo: '', descricao: '', status: 'ativo' });
    setFormError(null);
    setShowForm(true);
  };

  const openEdit = (item: Item) => {
    setEditing(item);
    setForm({ titulo: item.titulo, descricao: item.descricao, status: item.status });
    setFormError(null);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSaving(true);
    try {
      if (editing) {
        await itemsApi.update(editing.id, {
          titulo: form.titulo,
          descricao: form.descricao,
          status: form.status,
        });
      } else {
        await itemsApi.create(form.titulo, form.descricao, form.status);
      }
      setShowForm(false);
      await loadItems();
    } catch (err) {
      if (err instanceof ApiError) {
        setFormError(err.message);
      } else {
        setFormError('Não foi possível salvar. Tente novamente.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeleteError(null);
    setDeletingId(id);
    try {
      await itemsApi.remove(id);
      await loadItems();
    } catch (err) {
      if (err instanceof ApiError) {
        setDeleteError(err.message);
      } else {
        setDeleteError('Não foi possível excluir. Tente novamente.');
      }
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = items.filter(
    (it) =>
      it.titulo.toLowerCase().includes(search.toLowerCase()) ||
      it.descricao.toLowerCase().includes(search.toLowerCase())
  );

  const statusStyle = (status: string) => {
    const s = status.toLowerCase();
    if (s === 'ativo')
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (s === 'inativo')
      return 'bg-navy-50 text-navy-600 border-navy-100';
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

  return (
    <div className="fixed inset-0 z-[110] bg-sand-50 overflow-y-auto animate-fadeIn">
      {/* Top bar */}
      <div className="sticky top-0 z-20 bg-white border-b border-sand-100 shadow-sm">
        <div className="container-lux flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center">
              <ListTodo className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold text-navy-900 leading-none">
                Gerenciar Itens
              </h2>
              <p className="text-navy-400 text-xs mt-1">
                {total} {total === 1 ? 'item cadastrado' : 'itens cadastrados'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-sand-50 hover:bg-sand-100 flex items-center justify-center text-navy-600 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="container-lux py-8">
        {error && (
          <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {deleteError && (
          <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>{deleteError}</span>
          </div>
        )}

        {/* Upload area */}
        <div className="mb-6">
          <UploadArea />
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-300" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por título ou descrição..."
              className="w-full bg-white border border-sand-100 rounded-xl pl-10 pr-4 py-2.5 text-navy-900 text-sm placeholder:text-navy-300 focus:outline-none focus:border-gold-400 transition-all"
            />
          </div>
          <button
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Novo Item
          </button>
        </div>

        {/* List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-navy-300 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-sand-100">
            <ListTodo className="w-12 h-12 text-navy-200 mx-auto mb-3" />
            <p className="text-navy-400 text-base">
              {items.length === 0
                ? 'Nenhum item cadastrado ainda.'
                : 'Nenhum item encontrado na busca.'}
            </p>
            {items.length === 0 && (
              <button
                onClick={openCreate}
                className="mt-4 inline-flex items-center gap-2 text-gold-600 font-semibold text-sm hover:text-gold-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Criar primeiro item
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl border border-sand-100 hover:border-gold-200 hover:shadow-lg shadow-sm transition-all duration-300 p-5"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-serif text-lg font-semibold text-navy-900 leading-snug">
                    {item.titulo}
                  </h3>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${statusStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-navy-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {item.descricao}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-1.5 bg-navy-50 hover:bg-navy-900 text-navy-700 hover:text-white px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-300"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={deletingId === item.id}
                    className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-300 disabled:opacity-60"
                  >
                    {deletingId === item.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5" />
                    )}
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Form modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => !saving && setShowForm(false)}
        >
          <div className="absolute inset-0 bg-navy-950/80 nav-blur" />
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-sand-100">
              <h3 className="font-serif text-xl font-semibold text-navy-900">
                {editing ? 'Editar Item' : 'Novo Item'}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                disabled={saving}
                className="w-9 h-9 rounded-full bg-sand-50 hover:bg-sand-100 flex items-center justify-center text-navy-500 transition-colors disabled:opacity-60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="mx-6 mt-4 flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3.5 text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-navy-400 text-xs font-medium uppercase tracking-wider mb-2">
                  Título
                </label>
                <input
                  type="text"
                  required
                  value={form.titulo}
                  onChange={(e) => setForm({ ...form, titulo: e.target.value })}
                  placeholder="Título do item"
                  className="w-full bg-sand-50 border border-sand-100 rounded-xl px-4 py-3 text-navy-900 text-sm placeholder:text-navy-300 focus:outline-none focus:border-gold-400 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-navy-400 text-xs font-medium uppercase tracking-wider mb-2">
                  Descrição
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.descricao}
                  onChange={(e) => setForm({ ...form, descricao: e.target.value })}
                  placeholder="Descrição detalhada..."
                  className="w-full bg-sand-50 border border-sand-100 rounded-xl px-4 py-3 text-navy-900 text-sm placeholder:text-navy-300 focus:outline-none focus:border-gold-400 focus:bg-white transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-navy-400 text-xs font-medium uppercase tracking-wider mb-2">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full bg-sand-50 border border-sand-100 rounded-xl px-4 py-3 text-navy-900 text-sm focus:outline-none focus:border-gold-400 focus:bg-white transition-all cursor-pointer"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  disabled={saving}
                  className="flex-1 bg-sand-50 hover:bg-sand-100 text-navy-700 px-5 py-3 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-60"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editing ? 'Salvar' : 'Criar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
