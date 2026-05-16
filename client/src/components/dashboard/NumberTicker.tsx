import React, { useEffect, useState } from 'react'

export function NumberTicker({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDisplayValue((currentValue) => {
        const nextValue = currentValue + Math.ceil(value / 24)
        if (nextValue >= value) {
          window.clearInterval(timer)
          return value
        }
        return nextValue
      })
    }, 25)

    return () => window.clearInterval(timer)
  }, [value])

  return <span>{displayValue}</span>
}
