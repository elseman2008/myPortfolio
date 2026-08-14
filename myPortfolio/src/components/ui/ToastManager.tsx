import { useToast } from "../../contexts/ToastContext";
import { ToastManager as ToastManagerUI } from "../ui/Toast";

export function ToastManager() {
  const { toasts, removeToast } = useToast();
  return <ToastManagerUI toasts={toasts} onRemove={removeToast} />;
}
