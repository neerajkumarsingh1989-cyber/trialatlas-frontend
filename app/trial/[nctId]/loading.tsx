export default function Loading() {
  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="h-8 w-96 bg-neutral-200 rounded animate-pulse mb-4" />
        <div className="h-4 w-64 bg-neutral-200 rounded animate-pulse mb-8" />
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="h-8 w-28 bg-neutral-200 rounded animate-pulse flex-shrink-0" />
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-neutral-200 rounded animate-pulse" />
          ))}
        </div>
        <div className="h-80 bg-neutral-200 rounded animate-pulse" />
      </div>
    </div>
  )
}
