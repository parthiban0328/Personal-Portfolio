import { AnimatePresence, motion } from 'framer-motion'
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'

/** Announces success/error messages to screen readers (role=status) and sighted users. */
export default function Toast({ toast, onClose }) {
  return (
    <div className="toast-region" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className={`toast toast--${toast.type}`}
            role="status"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {toast.type === 'success' ? <FaCheckCircle aria-hidden="true" /> : <FaExclamationCircle aria-hidden="true" />}
            <span>{toast.message}</span>
            <button type="button" onClick={onClose} aria-label="Dismiss notification">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
