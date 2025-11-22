import { HTMLAttributes, forwardRef } from "react";

import { cn } from "@/utils/cn";

type CardProps = HTMLAttributes<HTMLDivElement>;

export const Card = forwardRef<HTMLDivElement, CardProps>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow", className)}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = "Card";
