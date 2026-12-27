import { useEffect } from 'react'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | NOVAC Engineering` : 'NOVAC Engineering | Civil, electrical, HVAC and data centres'
  }, [title])
}
