import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { cn } from '../../../../shared/utils/cn';

export interface AutoResizeTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  minRows?: number;
  maxRows?: number;
}

const AutoResizeTextarea = forwardRef<
  HTMLTextAreaElement,
  AutoResizeTextareaProps
>(
  (
    { minRows = 4, maxRows, className, value, style, onChange, ...props },
    ref
  ) => {
    const innerRef = useRef<HTMLTextAreaElement>(null);

    useImperativeHandle(ref, () => innerRef.current!);

    const resize = useCallback(() => {
      const textarea = innerRef.current;
      if (!textarea) return;

      // Reset so the textarea can shrink
      textarea.style.height = 'auto';

      const computed = window.getComputedStyle(textarea);
      const lineHeight = parseFloat(computed.lineHeight);

      const padding =
        parseFloat(computed.paddingTop) + parseFloat(computed.paddingBottom);

      const border =
        parseFloat(computed.borderTopWidth) +
        parseFloat(computed.borderBottomWidth);

      const minHeight = lineHeight * minRows + padding + border;

      const maxHeight = maxRows
        ? lineHeight * maxRows + padding + border
        : Infinity;

      const nextHeight = Math.min(
        Math.max(textarea.scrollHeight, minHeight),
        maxHeight
      );

      textarea.style.height = `${nextHeight}px`;
      textarea.style.overflowY =
        textarea.scrollHeight > maxHeight ? 'auto' : 'hidden';
    }, [maxRows, minRows]);

    useEffect(() => {
      resize();
    }, [value, resize]);

    return (
      <textarea
        {...props}
        ref={innerRef}
        value={value}
        rows={minRows}
        style={style}
        onChange={(e) => {
          resize();
          onChange?.(e);
        }}
        className={cn(
          'w-full resize-none overflow-hidden rounded-lg border border-border bg-input-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-all focus:border-accent focus:ring-2 focus:ring-ring/30 focus:outline-none',
          className
        )}
      />
    );
  }
);

AutoResizeTextarea.displayName = 'AutoResizeTextarea';

export default AutoResizeTextarea;
