import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, XCircle, X } from "lucide-react";
import { useEffect } from "react";

export type ToastType = "success" | "error";

interface ToastProps {
  isVisible: boolean;
  message: string;
  type?: ToastType;
  onClose: () => void;
  duration?: number;
}

export default function Toast({
  isVisible,
  message,
  type = "success",
  onClose,
  duration = 4000,
}: ToastProps) {
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 50, x: "-50%" }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="fixed bottom-8 left-1/2 z-[200] flex items-center gap-3 px-6 py-4 shadow-2xl border max-w-md"
          style={{
            backgroundColor: type === "success" ? "#1A1A1A" : "#7F1D1D",
            borderColor: type === "success" ? "#B88E2F" : "#DC2626",
          }}
        >
          {type === "success" ? (
            <CheckCircle size={20} className="text-editorial-accent flex-shrink-0" />
          ) : (
            <XCircle size={20} className="text-red-400 flex-shrink-0" />
          )}
          <p className="text-sm text-white font-medium">{message}</p>
          <button
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors flex-shrink-0 ml-2"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
