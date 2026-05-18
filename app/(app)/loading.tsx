export default function AppLoading() {
  return (
    <div className="flex flex-col gap-4 animate-pulse">
      <div className="h-28 rounded-2xl bg-slate-200/80" />
      <div className="grid grid-cols-2 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 rounded-2xl bg-slate-200/80" />
        ))}
      </div>
    </div>
  );
}
