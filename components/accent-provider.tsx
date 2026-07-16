'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

export const ACCENTS = [
  { id: 'teal', label: 'Teal', swatch: '#2dd4bf' },
  { id: 'blue', label: 'Blue', swatch: '#60a5fa' },
  { id: 'amber', label: 'Amber', swatch: '#fbbf24' },
  { id: 'rose', label: 'Rose', swatch: '#fb7185' },
  { id: 'lime', label: 'Lime', swatch: '#a3e635' },
] as const

export type AccentId = (typeof ACCENTS)[number]['id']

type AccentContextValue = {
  accent: AccentId
  setAccent: (accent: AccentId) => void
}

const AccentContext = createContext<AccentContextValue>({
  accent: 'teal',
  setAccent: () => {},
})

const STORAGE_KEY = 'mj-accent'

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState<AccentId>('teal')

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as AccentId | null
    if (stored && ACCENTS.some((a) => a.id === stored)) {
      setAccentState(stored)
      document.documentElement.setAttribute('data-accent', stored)
    } else {
      document.documentElement.setAttribute('data-accent', 'teal')
    }
  }, [])

  const setAccent = useCallback((next: AccentId) => {
    setAccentState(next)
    document.documentElement.setAttribute('data-accent', next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }, [])

  return (
    <AccentContext.Provider value={{ accent, setAccent }}>
      {children}
    </AccentContext.Provider>
  )
}

export function useAccent() {
  return useContext(AccentContext)
}
