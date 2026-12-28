interface PlainListProps {
  items: readonly { title: string; text: string }[]
  columns?: 2 | 3
}

const columnClasses = {
  2: 'sm:grid-cols-2',
  3: 'md:grid-cols-3',
}

export function PlainList({ items, columns = 3 }: PlainListProps) {
  return (
    <ul className={`grid gap-x-12 gap-y-10 ${columnClasses[columns]}`}>
      {items.map((item) => (
        <li key={item.title} className="border-t border-border pt-6">
          <h3 className="font-display text-xl font-semibold text-navy">{item.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-muted">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}
