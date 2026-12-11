import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// clsx       : menggabungkan class, termasuk yang bersyarat.
// twMerge    : menyelesaikan konflik utility Tailwind (class terakhir menang).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
