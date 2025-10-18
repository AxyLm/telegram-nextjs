import * as React from 'react';
import { cn } from '../../lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  maxHeight?: number;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, style, maxHeight, onInput, value, ...props }, ref) => {
    const innerRef = React.useRef<HTMLTextAreaElement | null>(null);

    React.useImperativeHandle(ref, () => innerRef.current!);

    const enableAutoGrow = typeof maxHeight === 'number';

    const adjustHeight = () => {
      const el = innerRef.current;
      if (!el || !enableAutoGrow) return;

      el.style.height = 'auto';
      el.style.overflowY = 'hidden';

      const nextHeight = Math.min(el.scrollHeight, maxHeight);
      el.style.height = `${nextHeight}px`;
      el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden';
    };

    React.useEffect(() => {
      if (enableAutoGrow) adjustHeight();
    }, [value]);

    const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
      if (enableAutoGrow) adjustHeight();
      onInput?.(e);
    };

    return (
      <textarea
        {...props}
        value={value}
        onInput={handleInput}
        ref={innerRef}
        className={cn(
          'flex w-full rounded-md bg-background text-sm ring-offset-background placeholder-[#6c757d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none',
          className
        )}
        style={{
          minHeight: '56px',
          ...style,
          ...(enableAutoGrow
            ? { maxHeight, overflowY: 'hidden' }
            : { height: '56px', overflowY: 'auto' })
        }}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
export { Textarea };
