export type Notice = { id: string; title: string; time: string; unread?: boolean };
export function NotificationList({ label, items, onRead, readLabel = "Mark as read", unreadLabel = "Unread:" }: { label: string; items: Notice[]; onRead: (id: string) => void; readLabel?: string; unreadLabel?: string }) {
  return (
    <ul aria-label={label} className="divide-y divide-line rounded-lg border border-line bg-surface">
      {items.map((n) => (
        <li key={n.id} className="flex items-center justify-between gap-3 p-4">
          <div><p className={n.unread ? "font-bold" : "font-medium text-muted"}>{n.unread && (<><span aria-hidden className="mr-2 inline-block size-2 rounded-full bg-primary" /><span className="sr-only">{unreadLabel} </span></>)}{n.title}</p><p className="text-sm text-muted">{n.time}</p></div>
          {n.unread && <button type="button" onClick={() => onRead(n.id)} className="rounded-md border border-line px-3 py-2 text-sm font-semibold hover:bg-surface2">{readLabel}</button>}
        </li>
      ))}
    </ul>
  );
}
