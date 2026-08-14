import {
  type InputHTMLAttributes,
  forwardRef,
  useId,
  useState,
} from "react";
import { cn } from "../../utils/cn";
import { Eye, EyeOff } from "lucide-react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, type, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-2 block font-mono text-xs uppercase tracking-wider text-ink-muted"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            className={cn(
              "w-full rounded-lg border border-base-border bg-base-raised/60 px-4 py-3 text-sm text-ink placeholder:text-ink-faint",
              "transition-all duration-200",
              "focus:border-signal-amber/60 focus:outline-none focus:ring-2 focus:ring-signal-amber/20",
              error && "border-ruby focus:ring-ruby/20",
              className
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:text-ink"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}
        </div>
        {error && (
          <p className="mt-1.5 font-mono text-xs text-ruby">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1.5 font-mono text-xs text-ink-faint">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-ink-muted">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            "w-full resize-none rounded-lg border border-base-border bg-base-raised/60 px-4 py-3 text-sm text-ink placeholder:text-ink-faint",
            "transition-all duration-200",
            "focus:border-signal-amber/60 focus:outline-none focus:ring-2 focus:ring-signal-amber/20",
            error && "border-ruby focus:ring-ruby/20",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1.5 font-mono text-xs text-ruby">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1.5 font-mono text-xs text-ink-faint">{helperText}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
