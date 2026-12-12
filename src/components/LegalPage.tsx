import { isPlaceholder, phoneDigits, site } from "@/site.config";

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker">Policies</p>
          <h1>{title}</h1>
          <p className="muted small">Last updated {site.legalLastUpdated}</p>
        </div>
      </header>
      <section className="section-tight">
        <div className="container">
          <article className="prose">
            <p className="draft-note" role="note">
              Draft: to be reviewed by a lawyer.
            </p>
            {children}
          </article>
        </div>
      </section>
    </>
  );
}

/** Our business identity, repeated on each legal page. */
export function BusinessIdentity() {
  return (
    <address>
      <strong>{site.legalName}</strong>
      {site.legalName !== site.name && <> (trading as {site.name})</>}
      <br />
      {!isPlaceholder(site.address) && (
        <>
          {site.address}
          <br />
        </>
      )}
      Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      <br />
      Phone: <a href={`tel:${phoneDigits(site.phone)}`}>{site.phone}</a>
    </address>
  );
}
