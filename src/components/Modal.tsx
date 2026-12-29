import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

/** Native dialog, so focus trapping, Escape and background inertness come from the browser. */
export function Modal({ isOpen, onClose, title, subtitle, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="sheet m-auto w-[calc(100%-32px)] max-w-[600px] rounded-[28px] bg-white text-ink"
    >
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <h2 id="modal-title" className="text-3xl leading-tight font-[650] tracking-[-0.03em]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full bg-mist transition-colors hover:bg-line"
          >
            <X className="size-5" />
          </button>
        </div>
        {subtitle && <p className="mt-2 text-mute">{subtitle}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </dialog>
  );
}
