import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { io, type Socket } from 'socket.io-client';
import { API_URL } from '@/lib/api';

export interface ServerAlert {
  mensagem: string;
  hora: string;
  id: number;
}

interface SocketContextValue {
  alerts: ServerAlert[];
  dismissAlert: (id: number) => void;
  connected: boolean;
}

const SocketContext = createContext<SocketContextValue | undefined>(undefined);

export function SocketProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<ServerAlert[]>([]);
  const [connected, setConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const idCounter = useRef(0);

  useEffect(() => {
    const socket = io(API_URL, { transports: ['websocket', 'polling'] });
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    socket.on('alerta_servidor', (data: { mensagem: string; hora: string }) => {
      idCounter.current += 1;
      const alert: ServerAlert = {
        mensagem: data.mensagem,
        hora: data.hora,
        id: idCounter.current,
      };
      setAlerts((prev) => [...prev, alert]);

      setTimeout(() => {
        setAlerts((prev) => prev.filter((a) => a.id !== alert.id));
      }, 8000);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const dismissAlert = (id: number) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <SocketContext.Provider value={{ alerts, dismissAlert, connected }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error('useSocket deve ser usado dentro de SocketProvider');
  return ctx;
}
