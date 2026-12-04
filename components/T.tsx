// Renders text. Any "[TODO: ...]" part gets a yellow highlight so it is easy to spot.
export default function T({ children }: { children: string }) {
  const parts = children.split(/(\[TODO[^\]]*\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[TODO") ? (
          <mark key={i} className="todo">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
}
