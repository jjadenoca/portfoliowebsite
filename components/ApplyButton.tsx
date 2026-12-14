// Scrolls to the book-a-call form.
export default function ApplyButton({ className = "" }: { className?: string }) {
  return (
    <a href="/#apply" className={`btn ${className}`}>
      Book a call <span aria-hidden="true">→</span>
    </a>
  );
}
