import Image from "next/image";
import { cn } from "@/lib/utils";

const SIZES = {
  xs: "size-14",
  sm: "size-20",
  md: "size-40 sm:size-44",
  lg: "size-52 sm:size-60",
  xl: "size-64 sm:size-72",
  /** Expanded hover size for dashboard bubbles */
  hover: "size-56 sm:size-64",
} as const;

type Props = {
  size?: keyof typeof SIZES;
  className?: string;
  children?: React.ReactNode;
  priority?: boolean;
  /** Grows to `hover` size on parent `.group:hover` */
  expandOnHover?: boolean;
};

export function BubbleShell({
  size = "md",
  className,
  children,
  priority = false,
  expandOnHover = false,
}: Props) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-visible transition-[width,height] duration-300 ease-out",
        SIZES[size],
        expandOnHover && "group-hover:size-56 sm:group-hover:size-64",
        className,
      )}
    >
      <Image
        src="/round_transparent_bubble.png"
        alt=""
        fill
        priority={priority}
        draggable={false}
        className="bubble-purple pointer-events-none scale-[1.2] object-contain select-none"
      />
      {children}
    </div>
  );
}

export { SIZES as BUBBLE_SIZES };
