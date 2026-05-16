import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { NumberTicker } from './NumberTicker'

export function StatCard({ title, value, description }: { title: string; value: number; description: string }) {
  return (
    <Card className="hover:-translate-y-1 transition">
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className="mt-2 text-4xl"><NumberTicker value={value} /></CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-sm text-slate-500 dark:text-slate-400">{description}</div>
      </CardContent>
    </Card>
  )
}
