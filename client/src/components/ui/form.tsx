import React from 'react'
import { Controller, ControllerRenderProps, FieldPath, FieldValues, FormProvider, useFormContext } from 'react-hook-form'
import { cn } from '../../lib/utils'

export { FormProvider as Form }

export function FormField<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues>>({
  name,
  render
}: {
  name: TName
  render: ({ field }: { field: ControllerRenderProps<TFieldValues, TName> }) => React.ReactNode
}) {
  const context = useFormContext<TFieldValues>()
  return <Controller control={context.control} name={name} render={({ field }) => <>{render({ field })}</>} />
}

export function FormItem({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('space-y-2', className)} {...props} />
}

export function FormLabel({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn('text-sm font-medium', className)} {...props} />
}

export function FormControl({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

export function FormMessage({ message }: { message?: string }) {
  if (!message) return null
  return <div className="text-sm text-rose-600 dark:text-rose-300">{message}</div>
}
