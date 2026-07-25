"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"

import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { buttonVariants, type ButtonVariantProps } from "@/components/ui/button-variants"

type Ripple = { id: number; x: number; y: number; size: number }

function Button({
  className,
  variant = "default",
  size = "default",
  onPointerDown,
  children,
  ...props
}: ButtonPrimitive.Props & ButtonVariantProps) {
  const prefersReducedMotion = useReducedMotion()
  const [ripples, setRipples] = React.useState<Ripple[]>([])

  const handlePointerDown: NonNullable<ButtonPrimitive.Props["onPointerDown"]> = (event) => {
    onPointerDown?.(event)
    if (prefersReducedMotion || event.button !== 0) return

    const rect = event.currentTarget.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 1.6
    const id = Date.now() + Math.random()

    setRipples((current) => [
      ...current,
      {
        id,
        x: event.clientX - rect.left - size / 2,
        y: event.clientY - rect.top - size / 2,
        size,
      },
    ])

    window.setTimeout(() => {
      setRipples((current) => current.filter((ripple) => ripple.id !== id))
    }, 650)
  }

  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      onPointerDown={handlePointerDown}
      {...props}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full bg-current opacity-40"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
            animation: "button-ripple 650ms ease-out forwards",
          }}
        />
      ))}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }
