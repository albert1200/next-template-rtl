import NextLink from "next/link"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const linkVariants = cva(
  "inline-flex items-center gap-1 text-sm font-medium underline-offset-4 transition-colors outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] rounded-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "text-primary hover:underline",
        muted: "text-muted-foreground hover:text-foreground hover:underline",
        destructive: "text-destructive hover:underline",
        foreground: "text-foreground hover:text-foreground/80 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface LinkProps
  extends React.ComponentProps<typeof NextLink>,
    VariantProps<typeof linkVariants> {}

function Link({ className, variant, ...props }: LinkProps) {
  return (
    <NextLink
      data-slot="link"
      className={cn(linkVariants({ variant, className }))}
      {...props}
    />
  )
}

export { Link, linkVariants }
