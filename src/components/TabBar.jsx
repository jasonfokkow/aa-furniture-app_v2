import { House, BookOpen, Package } from '@phosphor-icons/react'

const TABS = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'sop', label: 'SOP', Icon: BookOpen },
  { id: 'catalogue', label: 'Catalogue', Icon: Package },
]

export default function TabBar({ active, onChange }) {
  return (
    <nav className="tabbar">
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`tab-item${active === id ? ' active' : ''}`}
          onClick={() => onChange(id)}
          aria-label={label}
        >
          <Icon size={22} weight={active === id ? 'regular' : 'light'} />
          <span className="tab-label">{label}</span>
        </button>
      ))}
    </nav>
  )
}
