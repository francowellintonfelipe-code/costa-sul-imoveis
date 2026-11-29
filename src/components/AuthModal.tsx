import { useState, useEffect } from 'react';
import { X, LogIn, UserPlus, Mail, Lock, User, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { authApi, ApiError } from '@/lib/api';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const { login } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    setError(null);
    setSuccess(null);
  }, [mode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      if (mode === 'register') {
        await authApi.register(nome, email, senha);
        setSuccess('Cadastro realizado com sucesso! Você já pode fazer login.');
        setMode('login');
        setNome('');
        setSenha('');
      } else {
        await login(email, senha);
        onSuccess();
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Não foi possível conectar ao servidor. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-navy-950/80 nav-blur" />

      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-sand-50 hover:bg-sand-100 flex items-center justify-center text-navy-500 transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-7 sm:p-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-xl bg-navy-900 flex items-center justify-center">
              {mode === 'login' ? (
                <LogIn className="w-5 h-5 text-gold-400" />
              ) : (
                <UserPlus className="w-5 h-5 text-gold-400" />
              )}
            </div>
            <h2 className="font-serif text-2xl font-semibold text-navy-900">
              {mode === 'login' ? 'Entrar' : 'Criar Conta'}
            </h2>
          </div>
          <p className="text-navy-400 text-sm mb-6">
            {mode === 'login'
              ? 'Acesse sua conta para gerenciar seus itens.'
              : 'Crie sua conta para começar a usar a plataforma.'}
          </p>

          {error && (
            <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3.5 mb-4 text-sm animate-scaleIn">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-3.5 mb-4 text-sm animate-scaleIn">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-navy-400 text-xs font-medium uppercase tracking-wider mb-2">
                  Nome
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-300" />
                  <input
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full bg-sand-50 border border-sand-100 rounded-xl pl-10 pr-4 py-3 text-navy-900 text-sm placeholder:text-navy-300 focus:outline-none focus:border-gold-400 focus:bg-white transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-navy-400 text-xs font-medium uppercase tracking-wider mb-2">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-300" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  className="w-full bg-sand-50 border border-sand-100 rounded-xl pl-10 pr-4 py-3 text-navy-900 text-sm placeholder:text-navy-300 focus:outline-none focus:border-gold-400 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-navy-400 text-xs font-medium uppercase tracking-wider mb-2">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-300" />
                <input
                  type="password"
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-sand-50 border border-sand-100 rounded-xl pl-10 pr-4 py-3 text-navy-900 text-sm placeholder:text-navy-300 focus:outline-none focus:border-gold-400 focus:bg-white transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 disabled:opacity-60 text-white px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-lg"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : mode === 'login' ? (
                <LogIn className="w-4 h-4" />
              ) : (
                <UserPlus className="w-4 h-4" />
              )}
              {mode === 'login' ? 'Entrar' : 'Cadastrar'}
            </button>
          </form>

          <div className="mt-5 text-center text-sm text-navy-400">
            {mode === 'login' ? (
              <>
                Não tem conta?{' '}
                <button
                  onClick={() => setMode('register')}
                  className="text-gold-600 font-semibold hover:text-gold-700 transition-colors"
                >
                  Cadastre-se
                </button>
              </>
            ) : (
              <>
                Já tem conta?{' '}
                <button
                  onClick={() => setMode('login')}
                  className="text-gold-600 font-semibold hover:text-gold-700 transition-colors"
                >
                  Faça login
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
