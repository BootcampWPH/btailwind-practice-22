import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-transparent px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:opacity-85",
        secondary: "bg-secondary text-secondary-foreground hover:opacity-80",
        outline: "border-border bg-card text-card-foreground hover:bg-muted",
        destructive: "bg-destructive text-white hover:opacity-85",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>

export function Button({ className, variant, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant }), className)} {...props} />
}
