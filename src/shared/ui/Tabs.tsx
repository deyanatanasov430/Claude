interface TabsProps<T extends string> {
  active: T
  items: readonly T[]
  onChange: (value: T) => void
}

export const Tabs = <T extends string>({ active, items, onChange }: TabsProps<T>) => (
  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
    {items.map((item) => (
      <button
        className={`rounded-md px-3 py-1 text-sm ${
          active === item ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
        }`}
        key={item}
        onClick={() => onChange(item)}
        type="button"
      >
        {item}
      </button>
    ))}
  </div>
)
