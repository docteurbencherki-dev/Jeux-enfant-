import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import type { LanguageMode } from '../data/numbers';

interface OfflineIndicatorProps {
  language: LanguageMode;
}

export function OfflineIndicator({ language }: OfflineIndicatorProps) {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  const isRtl = language !== 'en';

  return (
    <div
      role="status"
      aria-live="polite"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-xl border-b-[3px] border-[#B9500C] bg-[#EA701A] px-3.5 py-1.5 text-xs font-bold text-white shadow-lg"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="font-arabic whitespace-nowrap">
        {isRtl ? 'بدون إنترنت — يعمل من الذاكرة' : 'Offline — playing cached version'}
      </span>
    </div>
  );
}
