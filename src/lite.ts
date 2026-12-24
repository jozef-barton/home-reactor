import { createElement as el, type ReactNode } from 'react'

type Content = { children: ReactNode }

export function Page({ title, children }: Content & { title: string }) {
  return el('main', { className: 'hr-page' }, el('h1', null, title), children)
}

export function Grid({ children }: Content) {
  return el('div', { className: 'hr-grid' }, children)
}

export function Card({ title, children }: Content & { title: string }) {
  return el('section', { className: 'hr-card' }, el('h2', null, title), children)
}

export function Toggle({ label, checked, disabled, onChange }: {
  label: string
  checked: boolean
  disabled?: boolean
  onChange: (checked: boolean) => void
}) {
  return el('label', null, el('input', {
    type: 'checkbox', checked, disabled,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => onChange(event.currentTarget.checked)
  }), ' ', label)
}
