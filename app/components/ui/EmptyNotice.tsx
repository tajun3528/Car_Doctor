/** Shown where a list would be when it's empty or the API couldn't be reached. */
export default function EmptyNotice({ unavailable, emptyText }: { unavailable: boolean; emptyText: string }) {
  return (
    <p className="rounded-xl border border-dashed border-card-border px-6 py-12 text-center text-lg text-body">
      {unavailable
        ? "Couldn't load this right now. Make sure the Car Doctor server is running."
        : emptyText}
    </p>
  );
}
