export default function Loading() {
  return (
    <main aria-busy="true">
      <div className="on-frame bg-frame py-12 sm:py-16">
        <div className="container-page">
          <div className="skeleton h-20 w-64 bg-white/10 sm:h-28" />
        </div>
      </div>
      <div className="container-page grid gap-8 py-10 lg:grid-cols-[17rem_1fr]">
        <div className="skeleton hidden h-96 lg:block" />
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i} className="flex flex-col gap-3">
              <div className="skeleton aspect-square" />
              <div className="skeleton h-4 w-3/4" />
              <div className="skeleton h-4 w-1/3" />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
