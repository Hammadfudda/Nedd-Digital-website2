import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, ProcessSteps, CtaBand, PrimaryLink } from "@/components/site/Blocks";
import { getService } from "@/lib/site";
const analyticsDashboard = { url: "/images/data-analysis-dashboard.png" };
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const s = getService(params.slug);
    if (!s) throw notFound();
    return { slug: s.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData && getService(loaderData.slug);
    if (!s) return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: s.metaTitle },
        { name: "description", content: s.metaDescription },
        { property: "og:title", content: s.metaTitle },
        { property: "og:description", content: s.metaDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const s = getService(Route.useLoaderData().slug);
  if (!s) throw notFound();
  return (
    <>
      <PageHero eyebrow={s.name} title={s.heroTitle} lead={s.heroLead}>
        <PrimaryLink to="/contact">{s.cta}</PrimaryLink>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        {s.slug === "power-bi-data-analytics" && <Link to="/portfolio" search={{ item: "data-analysis-dashboard" }} aria-label="View data analysis dashboard in portfolio"><img src={analyticsDashboard.url} alt="Product sales and market share data analysis dashboard" className="mb-12 w-full rounded-2xl border shadow-elegant" /></Link>}
        <h2 className="text-3xl font-semibold text-navy">{s.problemTitle}</h2>
        <ul className="mt-6 list-disc space-y-3 pl-5 text-muted-foreground">{s.problems.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="mt-8 max-w-3xl text-lg">{s.solution}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {s.offerings.map((o) => (
            <div key={o.title} className="rounded-2xl border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-lavender hover:shadow-elegant">
              <h3 className="text-lg font-semibold text-navy">{o.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{o.body}</p>
            </div>
          ))}
        </div>
      </section>
      {s.faqs && s.faqs.length > 0 && (
        <>
          <section
            className="mx-auto max-w-7xl px-5 pb-20 lg:px-8"
            aria-labelledby="service-faq-heading"
          >
            <div className="max-w-3xl">
              <h2 id="service-faq-heading" className="text-3xl font-semibold text-navy">
                Frequently asked questions
              </h2>
              <div className="mt-8 divide-y rounded-2xl border bg-card px-6">
                {s.faqs.map((faq) => (
                  <details key={faq.q} className="group py-5">
                    <summary className="cursor-pointer list-none pr-8 text-base font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
                      {faq.q}
                    </summary>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: s.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.q,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.a,
                  },
                })),
              }).replace(/</g, "\\u003c"),
            }}
          />
        </>
      )}
      <ProcessSteps steps={s.process} />
      {s.related.slug === "leave-management" ? <CtaBand title="Leave Management Software" body="Manage leave requests, approvals and balances in one place." cta="Explore the product" to="/products/leave-management" /> : <CtaBand title={s.related.prompt} body="Explore a related Nedd Digital solution." cta="Talk to us" />}
    </>
  );
}
