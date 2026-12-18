import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import type { LanguageMode } from '../data/numbers';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  language: LanguageMode;
}

export function PWAInstallButton({ language }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  const showAr = language === 'ar' || language === 'both';
  const showEn = language === 'en' || language === 'both';
  const isRtl = language !== 'en';

  const label = (
    <span className="flex items-center gap-1.5 whitespace-nowrap">
      {showAr && <span className="font-arabic">تثبيت التطبيق</span>}
      {showAr && showEn && <span aria-hidden="true">·</span>}
      {showEn && (
        <span className="font-latin" dir="ltr">
          Install App
        </span>
      )}
    </span>
  );

  if (isInstallable) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6DCCE] bg-white px-4 py-3 shadow-sm">
        <div className="flex min-w-0 flex-col leading-tight">
          {showAr && (
            <span className="font-arabic text-sm font-bold text-[#2C241E]">
              أضف اللعبة لهاتفك
            </span>
          )}
          {showEn && (
            <span className="font-latin text-xs font-medium text-[#6E6259]" dir="ltr">
              Play offline on your home screen
            </span>
          )}
        </div>
        <button
          type="button"
          data-testid="pwa-install-button"
          onClick={install}
          className="flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border-b-[3px] border-[#1F4FB0] bg-[#2F6FDE] px-4 text-xs font-bold text-white shadow-sm transition-all hover:brightness-105 active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 sm:text-sm"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          {label}
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6DCCE] bg-white px-4 py-3 shadow-sm">
        <div className="flex min-w-0 flex-col leading-tight">
          {showAr && (
            <span className="font-arabic text-sm font-bold text-[#2C241E]">
              تثبيت على iPhone / iPad
            </span>
          )}
          {showEn && (
            <span className="font-latin text-xs font-medium text-[#6E6259]" dir="ltr">
              Add to Home Screen
            </span>
          )}
        </div>
        <button
          type="button"
          data-testid="pwa-ios-install-button"
          onClick={() => setShowIOSGuide(true)}
          className="flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border-b-[3px] border-[#1F4FB0] bg-[#2F6FDE] px-4 text-xs font-bold text-white shadow-sm transition-all hover:brightness-105 active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 sm:text-sm"
        >
          <Share className="h-4 w-4 shrink-0" aria-hidden="true" />
          {label}
        </button>
      </div>

      {showIOSGuide && (
        <div
          role="presentation"
          onClick={() => setShowIOSGuide(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2C241E]/50 p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            dir={isRtl ? 'rtl' : 'ltr'}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border-2 border-white bg-[#FAF7F0] p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-arabic text-base font-bold text-[#2C241E]">
                {isRtl ? 'التثبيت على iPhone / iPad' : 'Install on iPhone / iPad'}
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label={isRtl ? 'إغلاق' : 'Close'}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white text-[#3F352D] hover:bg-[#F3ECE2]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <ol className="space-y-2 text-sm text-[#4A3F36]">
              {isRtl ? (
                <>
                  <li className="font-arabic">
                    ١. اضغط على زر <strong>المشاركة</strong> في متصفح Safari.
                  </li>
                  <li className="font-arabic">
                    ٢. مرّر للأسفل واختر <strong>إضافة إلى الشاشة الرئيسية</strong>.
                  </li>
                </>
              ) : (
                <>
                  <li className="font-latin">
                    1. Tap the <strong>Share</strong> button in Safari.
                  </li>
                  <li className="font-latin">
                    2. Scroll down and tap <strong>Add to Home Screen</strong>.
                  </li>
                </>
              )}
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 min-h-[42px] w-full cursor-pointer rounded-xl border-b-[3px] border-[#1A1410] bg-[#2C241E] text-sm font-bold text-white transition-all hover:bg-[#3F352D] active:translate-y-0.5 active:border-b-0"
            >
              {isRtl ? 'حسناً' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
