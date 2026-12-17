import { useEffect, useState } from 'react'
import { seed } from '../data'

export function useDemoData() {
  const [data, setData] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('sp-hrms-data') || 'null')
      if (!saved) return seed
      return {
        ...seed,
        ...saved,
        payrollSettings: { ...seed.payrollSettings, ...(saved.payrollSettings || {}) },
        companySettings: { ...seed.companySettings, ...(saved.companySettings || {}) },
        rolePermissions: { ...seed.rolePermissions, ...(saved.rolePermissions || {}) }
      }
    } catch {
      return seed
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('sp-hrms-data', JSON.stringify(data))
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [data])

  const reset = () => {
    setData(seed)
    localStorage.removeItem('sp-hrms-data')
  }

  return [data, setData, reset]
}
