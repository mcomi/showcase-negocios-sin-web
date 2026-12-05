export default function Stars({
  rating,
  size = "1rem",
}: {
  rating: number;
  size?: string;
}) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span
      className="stars"
      style={{ fontSize: size }}
      role="img"
      aria-label={`Calificación ${rating} de 5`}
    >
      <span className="stars-bg">★★★★★</span>
      <span className="stars-fg" style={{ width: `${pct}%` }}>
        ★★★★★
      </span>
    </span>
  );
}
