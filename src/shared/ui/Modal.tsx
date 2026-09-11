import type { PropsWithChildren } from 'react'

interface ModalProps extends PropsWithChildren {
  title: string
  open: boolean
  onClose: () => void
}

export const Modal = ({ title, open, onClose, children }: ModalProps) => {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={onClose}>
      <section
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <button className="text-slate-500 hover:text-slate-900" onClick={onClose} type="button">
            ✕
          </button>
        </header>
        {children}
      </section>
    </div>
  )
}
