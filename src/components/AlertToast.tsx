import { Bell, X } from 'lucide-react';
import { useSocket } from '@/context/SocketContext';

export default function AlertToast() {
  const { alerts, dismissAlert } = useSocket();

  if (alerts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-[200] flex flex-col gap-3 max-w-sm w-[calc(100%-2rem)] sm:w-auto">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className="bg-navy-900 text-white rounded-2xl shadow-2xl shadow-navy-950/30 border border-gold-500/30 overflow-hidden animate-slideInRight"
        >
          <div className="flex items-start gap-3 p-4">
            <div className="w-10 h-10 rounded-xl bg-gold-500 flex items-center justify-center flex-shrink-0">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gold-400 text-[10px] font-semibold uppercase tracking-widest mb-0.5">
                Alerta do Servidor
              </p>
              <p className="text-white text-sm font-medium leading-snug break-words">
                {alert.mensagem}
              </p>
              {alert.hora && (
                <p className="text-white/40 text-xs mt-1.5">{alert.hora}</p>
              )}
            </div>
            <button
              onClick={() => dismissAlert(alert.id)}
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors flex-shrink-0"
              aria-label="Fechar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="h-1 bg-white/10">
            <div className="h-full bg-gold-500 animate-toastProgress" />
          </div>
        </div>
      ))}
    </div>
  );
}
