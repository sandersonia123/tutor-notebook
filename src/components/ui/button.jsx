import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'notebook-btn',
        primary: 'bg-[#b8860b] text-white border-2 border-[#b8860b] hover:bg-[#a0750a] shadow-notebook hover:shadow-notebook-hover',
        ghost: 'border-0 shadow-none bg-transparent hover:bg-[#fff3d6]',
        outline: 'border-2 border-dashed border-[#d4c5a9] bg-transparent hover:border-[#b8860b]',
        danger: 'bg-red-50 text-red-600 border-2 border-red-200 hover:bg-red-100 hover:border-red-400',
      },
      size: {
        default: 'h-10 px-6 py-2',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-12 px-8 text-lg',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
})
Button.displayName = 'Button'

export { Button, buttonVariants }
