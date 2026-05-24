import Image from "next/image";

/** Placeholder mascot — swap image or SVG when final avatar asset is ready */
export function SidebarMascot() {
  return (
    <div
      className="relative mx-auto mb-3 flex size-15 items-center justify-center"
      aria-hidden
    >
      <span className="absolute -top-0.5 left-3 text-sm text-violet-400/90">
        ✦
      </span>
      <span className="absolute top-2 right-1 text-xs text-violet-300/90">
        ✦
      </span>
      <span className="absolute bottom-3 left-0 text-[10px] text-violet-300/80">
        ✦
      </span>

      <div className="relative size-24">
        <Image
          src="/round_transparent_bubble.png"
          alt=""
          fill
          className="bubble-purple object-contain"
          draggable={false}
        />
        {/* Face placeholder */}
        <div className="absolute inset-0 flex items-center justify-center pt-1">
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex gap-2.5">
              <span className="size-1.5 rounded-full bg-violet-800/55" />
              <span className="size-1.5 rounded-full bg-violet-800/55" />
            </div>
            <span className="block h-2 w-4 rounded-b-full border-b-2 border-violet-800/45" />
          </div>
        </div>
      </div>
    </div>
  );
}
