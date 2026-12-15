import { Sparkle, X } from '@phosphor-icons/react';
import { useEffect } from 'react';

interface StreakCelebrationModalProps {
  open: boolean;
  streak: number;
  onClose: () => void;
}

export function StreakCelebrationModal({
  open,
  streak,
  onClose,
}: StreakCelebrationModalProps) {
  const isFestive = streak >= 6;

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const filledDots = Math.min(streak, 7);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b1722]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Streak ibadah ${streak} hari`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#ebd9e0] bg-white p-6 sm:p-7 text-center shadow-2xl ${
          isFestive ? 'animate-modal-bounce' : 'sm:animate-modal-in'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pop-up streak"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ebd9e0] bg-white/90 text-[#6c5260] transition-colors hover:bg-[#f6ede9] hover:text-[#2b1722]"
        >
          <X size={16} weight="bold" aria-hidden="true" />
        </button>

        <div className="relative z-10">
          <div className="mx-auto flex h-36 w-36 items-center justify-center">
            <img
              src={
                isFestive
                  ? '/image/streak-flame-festive.gif'
                  : '/image/streak-flame-calm.gif'
              }
              alt={
                isFestive
                  ? `Maskot api streak ${streak} hari meriah`
                  : `Maskot api streak ${streak} hari`
              }
              width={144}
              height={144}
              className="h-36 w-36 object-contain select-none"
            />
          </div>

          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#ebd9e0] bg-[#fdf4f7] px-3.5 py-1 text-xs font-semibold text-[#be416a]">
            {isFestive && <Sparkle size={13} weight="fill" aria-hidden="true" />}
            <span>
              {isFestive
                ? `${streak} Hari Istiqomah`
                : `${streak} Hari Streak`}
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-semibold text-[#2b1722]">
            {isFestive ? 'Semangatmu Bersinar!' : 'Langkah Awal yang Baik'}
          </h2>

          <p className="mt-1.5 text-sm text-[#6c5260] leading-relaxed">
            {isFestive
              ? `MasyaAllah, ${streak} hari berturut-turut menjaga amalan. Terus rawat cahaya istiqomahmu!`
              : 'Setiap kebaikan kecil yang dijaga hari ini akan menumbuhkan ketenangan esok.'}
          </p>

          {isFestive && (
            <div
              className="mt-4 flex items-center justify-center gap-2"
              aria-label={`Progres ${filledDots} dari 7 hari`}
            >
              {Array.from({ length: 7 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    idx < filledDots
                      ? 'bg-[#be416a]'
                      : 'bg-[#f6ede9] border border-[#ebd9e0]'
                  }`}
                />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="btn-primary mt-6 w-full justify-center py-2.5 text-sm"
          >
            {isFestive ? 'Pertahankan!' : 'Lanjutkan'}
          </button>
        </div>
      </div>
    </div>
  );
}
