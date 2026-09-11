import type { PropsWithChildren } from 'react'
import { cn } from '../lib/cn'

interface DrawerProps extends PropsWithChildren {
  open: boolean
  onClose: () => void
}

export const Drawer = ({ children, open, onClose }: DrawerProps) => (
  <>
    <div
      className={cn('fixed inset-0 z-40 bg-slate-900/40 transition md:hidden', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
      onClick={onClose}
    />
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-50 w-72 transform bg-white p-4 shadow-lg transition md:hidden',
        open ? 'translate-x-0' : '-translate-x-full',
      )}
    >
      {children}
    </aside>
  </>
)
