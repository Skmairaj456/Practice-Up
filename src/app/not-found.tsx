import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow">
        <p className="eyebrow">Page not found</p>
        <h1>We couldn&apos;t find that page</h1>
        <p className="lead">The link may be old, or the address may have a typo.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
