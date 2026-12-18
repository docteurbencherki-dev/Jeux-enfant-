import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Plus,
  RotateCcw,
  Trash2,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import type { LanguageMode } from '../data/numbers';
import {
  addPlayerToSettings,
  createDefaultPlayerSettings,
  removePlayerFromSettings,
  type PlayerGender,
  type PlayerSettings,
  type TurnMode,
} from '../game/players';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsModalProps {
  open: boolean;
  language: LanguageMode;
  settings: PlayerSettings;
  onChange: (next: PlayerSettings) => void;
  onClose: () => void;
}

export function SettingsModal({
  open,
  language,
  settings,
  onChange,
  onClose,
}: SettingsModalProps) {
  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [gender, setGender] = useState<PlayerGender>('boy');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const showAr = language === 'ar' || language === 'both';
  const showEn = language === 'en' || language === 'both';
  const isRtl = language !== 'en';

  const handleAdd = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = nameAr.trim();
    if (!trimmed) return;
    onChange(
      addPlayerToSettings(settings, {
        nameAr: trimmed,
        nameEn: nameEn.trim() || undefined,
        gender,
      }),
    );
    setNameAr('');
    setNameEn('');
    setGender('boy');
  };

  const handleTurnMode = (mode: TurnMode) => {
    const selectedPlayerId =
      settings.players.length === 0
        ? null
        : settings.selectedPlayerId &&
            settings.players.some((p) => p.id === settings.selectedPlayerId)
          ? settings.selectedPlayerId
          : settings.players[0].id;
    onChange({
      ...settings,
      turnMode: mode,
      selectedPlayerId,
    });
  };

  const handleSelectSingle = (playerId: string) => {
    onChange({
      ...settings,
      turnMode: 'single',
      selectedPlayerId: playerId,
    });
  };

  const handleDelete = (playerId: string) => {
    onChange(removePlayerFromSettings(settings, playerId));
  };

  const handleReset = () => {
    onChange(createDefaultPlayerSettings());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C241E]/45 p-3 sm:p-5"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        data-testid="settings-modal"
        dir={isRtl ? 'rtl' : 'ltr'}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-[28px] border-2 border-white bg-[#FAF7F0] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE0D2] bg-white px-5 py-4 sm:px-6">
          <h2
            id="settings-modal-title"
            className="flex items-center gap-2 text-lg font-bold text-[#2C241E] sm:text-xl"
          >
            {showAr && <span className="font-arabic">إعدادات الأطفال</span>}
            {showAr && showEn && (
              <span className="text-[#B8AA99]" aria-hidden="true">
                ·
              </span>
            )}
            {showEn && (
              <span className="font-latin" dir="ltr">
                Kids Settings
              </span>
            )}
          </h2>
          <button
            type="button"
            data-testid="settings-close-button"
            onClick={onClose}
            aria-label={isRtl ? 'إغلاق الإعدادات' : 'Close settings'}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border-b-[3px] border-[#DFD4C5] bg-[#FAF7F0] text-[#3F352D] transition-all hover:bg-[#F3ECE2] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
          <PWAInstallButton language={language} />

          {/* Section 1: Turn Mode */}
          <div className="flex flex-col gap-2">
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#5E5248]">
              {showAr && <span className="font-arabic">نظام الأسئلة</span>}
              {showAr && showEn && <span aria-hidden="true">·</span>}
              {showEn && (
                <span className="font-latin" dir="ltr">
                  Question Mode
                </span>
              )}
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                data-testid="turn-mode-alternate"
                aria-pressed={settings.turnMode === 'alternate'}
                onClick={() => handleTurnMode('alternate')}
                className={`flex min-h-[64px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-2 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  settings.turnMode === 'alternate'
                    ? 'border-[#EA701A] bg-[#FEF1E6] text-[#B9500C] shadow-sm'
                    : 'border-[#E6DCCE] bg-white text-[#5E5248] hover:bg-[#FDF9F3]'
                }`}
              >
                <Users className="h-5 w-5" aria-hidden="true" />
                <span className="flex flex-wrap items-center justify-center gap-1 text-xs font-bold sm:text-sm">
                  {showAr && <span className="font-arabic">بالتناوب</span>}
                  {showAr && showEn && <span aria-hidden="true">·</span>}
                  {showEn && (
                    <span className="font-latin" dir="ltr">
                      Take turns
                    </span>
                  )}
                </span>
              </button>

              <button
                type="button"
                data-testid="turn-mode-single"
                aria-pressed={settings.turnMode === 'single'}
                onClick={() => handleTurnMode('single')}
                className={`flex min-h-[64px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-2 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  settings.turnMode === 'single'
                    ? 'border-[#2F6FDE] bg-[#EAF1FC] text-[#1F4FB0] shadow-sm'
                    : 'border-[#E6DCCE] bg-white text-[#5E5248] hover:bg-[#FDF9F3]'
                }`}
              >
                <UserRound className="h-5 w-5" aria-hidden="true" />
                <span className="flex flex-wrap items-center justify-center gap-1 text-xs font-bold sm:text-sm">
                  {showAr && <span className="font-arabic">طفل واحد</span>}
                  {showAr && showEn && <span aria-hidden="true">·</span>}
                  {showEn && (
                    <span className="font-latin" dir="ltr">
                      One child
                    </span>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Section 2: Kids List */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#5E5248]">
                {showAr && <span className="font-arabic">أسماء الأطفال</span>}
                {showAr && showEn && <span aria-hidden="true">·</span>}
                {showEn && (
                  <span className="font-latin" dir="ltr">
                    Children ({settings.players.length})
                  </span>
                )}
              </h3>
              {settings.turnMode === 'single' && settings.players.length > 0 && (
                <span className="font-arabic text-xs font-semibold text-[#1F4FB0]">
                  {isRtl ? 'اختر طفلاً واحداً' : 'Pick one child'}
                </span>
              )}
            </div>

            {settings.players.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8CCBC] bg-white/70 px-4 py-4 text-center text-sm text-[#6E6259]">
                {showAr && (
                  <p className="font-arabic">
                    لا توجد أسماء حالياً — ستُطرح الأسئلة بدون اسم حتى تضيف طفلاً.
                  </p>
                )}
                {showEn && (
                  <p className="font-latin mt-0.5 text-xs" dir="ltr">
                    No kids added — questions will play without a name.
                  </p>
                )}
              </div>
            ) : (
              <ul className="flex flex-col gap-2">
                {settings.players.map((player) => {
                  const isSingleSelected =
                    settings.turnMode === 'single' &&
                    settings.selectedPlayerId === player.id;
                  const showDiffEn =
                    player.nameEn.trim() && player.nameEn !== player.nameAr;

                  return (
                    <li
                      key={player.id}
                      style={{
                        backgroundColor: isSingleSelected ? player.softBg : '#FFFFFF',
                        borderColor: isSingleSelected ? player.accentHex : '#E6DCCE',
                      }}
                      className="flex items-center gap-2 rounded-2xl border-2 px-3 py-2 shadow-sm transition-colors"
                    >
                      <button
                        type="button"
                        data-testid={`select-single-player-${player.id}`}
                        onClick={() => handleSelectSingle(player.id)}
                        className="flex min-h-[40px] flex-1 cursor-pointer items-center gap-2.5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                      >
                        <span
                          style={{
                            backgroundColor: player.softBg,
                            borderColor: player.borderHex,
                            color: player.accentHex,
                          }}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-base font-bold"
                        >
                          {isSingleSelected ? (
                            <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
                          ) : (
                            <UserRound className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>

                        <span className="flex min-w-0 flex-1 flex-col leading-tight">
                          <span className="flex flex-wrap items-center gap-1.5">
                            <span className="font-arabic text-base font-bold text-[#2C241E]">
                              {player.nameAr}
                            </span>
                            {showDiffEn && (
                              <span
                                className="font-latin text-xs font-semibold text-[#6E6259]"
                                dir="ltr"
                              >
                                ({player.nameEn})
                              </span>
                            )}
                          </span>
                          <span className="text-xs font-medium text-[#7A6C60]">
                            {player.gender === 'girl'
                              ? isRtl
                                ? 'بنت'
                                : 'Girl'
                              : isRtl
                                ? 'ولد'
                                : 'Boy'}
                          </span>
                        </span>
                      </button>

                      <button
                        type="button"
                        data-testid={`delete-player-${player.id}`}
                        onClick={() => handleDelete(player.id)}
                        aria-label={
                          isRtl
                            ? `حذف ${player.nameAr}`
                            : `Remove ${player.nameEn}`
                        }
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#8A7D72] transition-colors hover:bg-[#FDECEC] hover:text-[#B62D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Section 3: Add Child Form */}
          <form
            onSubmit={handleAdd}
            className="flex flex-col gap-3 rounded-2xl border border-[#E6DCCE] bg-white p-4 shadow-sm"
          >
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#5E5248]">
              {showAr && <span className="font-arabic">إضافة طفل جديد</span>}
              {showAr && showEn && <span aria-hidden="true">·</span>}
              {showEn && (
                <span className="font-latin" dir="ltr">
                  Add a Child
                </span>
              )}
            </h3>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                data-testid="add-player-name-ar"
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                placeholder="الاسم بالعربية (مثال: يوسف)"
                aria-label="الاسم بالعربية"
                maxLength={24}
                dir="rtl"
                className="font-arabic min-h-[44px] w-full rounded-xl border border-[#DFD4C5] bg-[#FAF7F0] px-3.5 text-sm font-semibold text-[#2C241E] placeholder:text-[#9A8E82] focus:border-[#EA701A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
              <input
                type="text"
                data-testid="add-player-name-en"
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="English name (optional)"
                aria-label="English name (optional)"
                maxLength={24}
                dir="ltr"
                className="font-latin min-h-[44px] w-full rounded-xl border border-[#DFD4C5] bg-[#FAF7F0] px-3.5 text-sm font-semibold text-[#2C241E] placeholder:text-[#9A8E82] focus:border-[#EA701A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div
                role="group"
                aria-label={isRtl ? 'جنس الطفل' : 'Child gender'}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E6DCCE] bg-[#FAF7F0] p-1"
              >
                <button
                  type="button"
                  data-testid="add-player-gender-boy"
                  aria-pressed={gender === 'boy'}
                  onClick={() => setGender('boy')}
                  className={`min-h-[36px] cursor-pointer rounded-lg px-3.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 ${
                    gender === 'boy'
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-[#66594E] hover:bg-white'
                  }`}
                >
                  {isRtl ? 'ولد' : 'Boy'}
                </button>
                <button
                  type="button"
                  data-testid="add-player-gender-girl"
                  aria-pressed={gender === 'girl'}
                  onClick={() => setGender('girl')}
                  className={`min-h-[36px] cursor-pointer rounded-lg px-3.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 ${
                    gender === 'girl'
                      ? 'bg-[#C0267D] text-white shadow-sm'
                      : 'text-[#66594E] hover:bg-white'
                  }`}
                >
                  {isRtl ? 'بنت' : 'Girl'}
                </button>
              </div>

              <button
                type="submit"
                data-testid="add-player-submit"
                disabled={!nameAr.trim()}
                className="flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border-b-[3px] border-[#1B733E] bg-[#269B56] px-5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#228B4D] active:translate-y-0.5 active:border-b-0 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <Plus className="h-4 w-4" strokeWidth={2.8} aria-hidden="true" />
                <span className="flex items-center gap-1 whitespace-nowrap">
                  {showAr && <span className="font-arabic">إضافة</span>}
                  {showAr && showEn && <span aria-hidden="true">·</span>}
                  {showEn && (
                    <span className="font-latin" dir="ltr">
                      Add
                    </span>
                  )}
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-[#EAE0D2] bg-white px-5 py-3.5 sm:px-6">
          <button
            type="button"
            data-testid="settings-reset-button"
            onClick={handleReset}
            className="flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl px-3 text-xs font-bold text-[#6E6259] transition-colors hover:bg-[#F3ECE2] hover:text-[#2C241E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span className="font-arabic">
              {isRtl ? 'الافتراضي (سند ونور اليقين)' : 'Reset defaults'}
            </span>
          </button>

          <button
            type="button"
            data-testid="settings-done-button"
            onClick={onClose}
            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border-b-[3px] border-[#1A1410] bg-[#2C241E] px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#3F352D] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              {showAr && <span className="font-arabic">تم</span>}
              {showAr && showEn && <span aria-hidden="true">·</span>}
              {showEn && (
                <span className="font-latin" dir="ltr">
                  Done
                </span>
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
