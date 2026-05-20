export function MetaGrid({ children, cols = 2 }) {
  const colClass =
    cols === 3
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : cols === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2";

  return (
    <div className={`grid grid-cols-1 gap-4 ${colClass}`}>{children}</div>
  );
}
