export default function PageLoading() {
  return (
    <div className="page py-24" role="status" aria-live="polite">
      <div className="flex flex-col gap-2" aria-hidden="true">
        <span className="h-2 w-24 animate-pulse rounded-full bg-interface" />
        <span className="h-2 w-24 animate-pulse rounded-full bg-api [animation-delay:150ms]" />
        <span className="h-2 w-24 animate-pulse rounded-full bg-data [animation-delay:300ms]" />
        <span className="h-2 w-24 animate-pulse rounded-full bg-cloud [animation-delay:450ms]" />
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  )
}
