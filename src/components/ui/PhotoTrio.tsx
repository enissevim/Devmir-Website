interface Photo {
  src: string
  alt: string
  /** Tailwind object-position class, when the subject is off center. */
  position?: string
}

/** One wide photo between two narrow ones. On phones the wide one comes first. */
export function PhotoTrio({ left, main, right }: { left: Photo; main: Photo; right: Photo }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[1fr_1.7fr_1fr] md:gap-4">
      <img
        src={main.src}
        alt={main.alt}
        fetchPriority="high"
        className={`col-span-2 h-56 w-full rounded-xl object-cover md:order-2 md:col-span-1 md:h-[21rem] ${main.position ?? ''}`}
      />
      <img
        src={left.src}
        alt={left.alt}
        className={`h-44 w-full rounded-xl object-cover md:order-1 md:h-[21rem] ${left.position ?? ''}`}
      />
      <img
        src={right.src}
        alt={right.alt}
        className={`h-44 w-full rounded-xl object-cover md:order-3 md:h-[21rem] ${right.position ?? ''}`}
      />
    </div>
  )
}
