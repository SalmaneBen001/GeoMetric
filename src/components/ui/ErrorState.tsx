export default function ErrorState({ error }: { error: Error }) {
  return (
    <p
      role="alert"
      className="rounded-xl border border-rose-200 bg-white p-6 text-sm text-rose-700 shadow-sm"
    >
      {error.message}
    </p>
  );
}
