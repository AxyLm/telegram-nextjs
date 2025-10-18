import { cn } from '@/lib';

export function ToggleSwitch({
  checked,
  onChange,
  disabled
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (disabled) return;
        onChange(!checked);
      }}
      aria-pressed={checked}
      className={cn(
        'w-11 h-6 rounded-full p-[3px] flex items-center transition-all',
        checked ? 'bg-[#2AAE67] justify-end' : 'bg-[#E5E7EB] justify-start',
        disabled && 'opacity-60 cursor-not-allowed'
      )}
    >
      <span className={cn('w-4 h-4 rounded-full bg-white shadow transform transition-transform')} />
    </button>
  );
}
