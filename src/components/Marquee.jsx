/**
 * One line of giant text that moves sideways without stopping.
 * The text is repeated so the loop has no gap. It pauses on hover
 * and stands still for people who turned off motion.
 */
export default function Marquee({ text, reverse = false, className = '' }) {
  const seconds = Math.max(22, text.length * 2.4);
  return (
    <span
      className={`marquee ${reverse ? 'is-reverse' : ''} ${className}`}
      style={{ '--dur': `${seconds}s` }}
      aria-hidden="true"
    >
      <span className="marquee-track">
        {[0, 1, 2, 3].map((i) => (
          <span key={i}>
            {text}
            <i className="marquee-dot" />
          </span>
        ))}
      </span>
    </span>
  );
}
