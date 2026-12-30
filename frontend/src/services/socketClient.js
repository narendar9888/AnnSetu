import { io } from 'socket.io-client';
import { ENV } from '@/config/env';

class RealtimeSocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  connect(token) {
    if (!ENV.SOCKET_URL || this.socket) return;
    try {
      this.socket = io(ENV.SOCKET_URL, {
        auth: { token },
        transports: ['websocket', 'polling'],
        reconnectionAttempts: 3,
      });
      this.listeners.forEach((callbacks, event) => {
        callbacks.forEach((cb) => this.socket.on(event, cb));
      });
    } catch {
      // Graceful fallback to local event emitter in demo mode
    }
  }

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event).add(callback);
    if (this.socket) {
      this.socket.on(event, callback);
    }
    return () => this.off(event, callback);
  }

  off(event, callback) {
    this.listeners.get(event)?.delete(callback);
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  emit(event, payload) {
    if (this.socket?.connected) {
      this.socket.emit(event, payload);
    }
    this.listeners.get(event)?.forEach((cb) => cb(payload));
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export const socketClient = new RealtimeSocketService();
