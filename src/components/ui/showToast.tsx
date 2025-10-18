// toastHelper.tsx
import * as React from 'react';
import { AlertTriangle, CheckIcon } from 'lucide-react';
import { toast } from './use-toast';

export function showErrorToast(message: string, duration?: number) {
  toast({
    variant: 'error',
    description: (
      <div className="flex items-center space-x-2">
        <AlertTriangle className="w-4 h-4 text-white" />
        <span className="text-sm font-medium text-white">{message}</span>
      </div>
    ),
    duration: duration ?? 3000
  });
}
export function showSuccessToast(message: string, duration?: number) {
  toast({
    variant: 'default',
    description: (
      <div className="flex items-center space-x-[10px]">
        <CheckIcon className="size-4 text-[#00a186]" />
        <span className="text-[16px] font-medium text-customs">{message}</span>
      </div>
    ),
    style: {
      background: 'linear-gradient(0deg, rgba(42, 174, 103, 0.1), rgba(42, 174, 103, 0.1)), #FFFFFF'
    },
    className: 'shadow-[0px_12px_32px_0px_#00000005]  rounded-[10px] py-4',
    duration: duration ?? 3000
  });
}
