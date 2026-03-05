export default function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
      {children}
    </span>
  );
}