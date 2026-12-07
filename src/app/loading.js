export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
      <div className="animate-pulse space-y-8">
        <div className="h-4 w-40 rounded-full bg-line" />
        <div className="h-16 w-2/3 rounded-2xl bg-line" />
        <div className="h-5 w-1/2 rounded-full bg-line" />
        <div className="aspect-[16/10] w-full rounded-[2rem] bg-line" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-24 rounded-2xl bg-line" />
          <div className="h-24 rounded-2xl bg-line" />
          <div className="h-24 rounded-2xl bg-line" />
        </div>
      </div>
    </main>
  );
}
