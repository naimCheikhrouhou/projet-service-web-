import { AnimatePresence, motion } from 'framer-motion';

export interface ToastMsg { id: number; text: string; ok: boolean }

export default function Toasts({ items }: { items: ToastMsg[] }) {
  return (
    <div className="toasts">
      <AnimatePresence>
        {items.map(t => (
          <motion.div key={t.id} layout className={'toast ' + (t.ok ? 'ok' : 'err')}
            initial={{ opacity: 0, x: 60, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60 }} transition={{ type: 'spring', stiffness: 380, damping: 28 }}>
            {t.ok ? '✅' : '⚠️'} {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
