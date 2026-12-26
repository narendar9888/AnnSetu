import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, Send, X } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
import { useAppMutations, useMessages } from '@/hooks/useFoodRescue';
import { formatRelativeTime } from '@/utils/formatters';
import { Button } from '@/components/ui/Button';

export function ChatDrawer() {
  const open = useUIStore((s) => s.chatOpen);
  const setOpen = useUIStore((s) => s.setChatOpen);
  const user = useAuthStore((s) => s.user);
  const { data: messages = [] } = useMessages();
  const { sendMessage } = useAppMutations();
  const [text, setText] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage.mutate(
      { channel: 'Rescue #301 · Produce Crates', text: text.trim() },
      { onSuccess: () => setText('') }
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-[#052E16]/25 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: 380 }}
            animate={{ x: 0 }}
            exit={{ x: 380 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col glass-panel-strong border-l border-[#14532D]/15"
          >
            <div className="flex items-center justify-between border-b border-[#14532D]/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4 text-[#16A34A]" strokeWidth={1.75} />
                <div>
                  <h3 className="text-sm font-semibold text-[#14532D]">Rescue Coordination Chat</h3>
                  <p className="text-[11px] text-slate-500">Live Socket.IO channel · Donor, NGO & Volunteer</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-[#14532D]/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m) => {
                const mine = m.senderName === user?.name;
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                  >
                    <span className="mb-1 text-[11px] text-slate-500">
                      {m.senderName} · <span className="capitalize">{m.senderRole}</span> ·{' '}
                      {formatRelativeTime(m.createdAt)}
                    </span>
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        mine
                          ? 'bg-[#14532D] text-white'
                          : 'bg-white/85 border border-[#14532D]/12 text-slate-800'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-[#14532D]/10 bg-white/60 p-3.5"
            >
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a coordination update"
                className="glass-input flex-1 py-2"
              />
              <Button type="submit" size="sm" loading={sendMessage.isPending}>
                <Send className="h-3.5 w-3.5" />
                Send
              </Button>
            </form>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
