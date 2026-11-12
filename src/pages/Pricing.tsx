import { Seo } from "../components/Seo";
import { breadcrumbJsonLd } from "../lib/structuredData";

const plans = [
  {
    name: "Launch",
    description: "For a new business that needs to look professional and be found locally.",
    monthly: "$149 / month",
    annual: "or $1,490 / year",
    features: [
      "Up to 5-7 pages, structured around what customers search for",
      "Hosting, SSL, backups and maintenance included",
      "SEO foundation: titles, metadata, sitemap, mobile optimisation, Search Console",
      "Google Business Profile setup",
      "1 hour of edits per month",
    ],
  },
  {
    name: "Growth  -  Most popular",
    description: "For service businesses that want enquiries, not just a brochure site.",
    monthly: "$249 / month",
    annual: "or $2,490 / year",
    featured: true,
    features: [
      "Everything in Launch, up to 12 pages",
      "1 new service / helpful page per month",
      "Google Business Profile management and review guidance",
      "Monthly enquiry and traffic report, in plain English",
    ],
  },
  {
    name: "SEO Growth",
    description: "For competitive local niches that need ongoing visibility work.",
    monthly: "$499 / month",
    annual: "or $4,990 / year",
    features: [
      "Everything in Growth",
      "Ongoing content and on-page optimisation",
      "Local citation and link work",
      "Competitor and ranking review each month",
    ],
  },
];

export function Pricing() {
  return (
    <>
      <Seo
        title="Pricing | WebGrow SG"
        description="Simple monthly pricing for professional, SEO-ready websites for Singapore businesses. Hosting, maintenance and SEO foundation included."
        path="/pricing/"
        jsonLd={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing/" },
        ])}
      />

      <section className="pricing-page" aria-labelledby="pricing-title">
        <div className="pricing-page-header">
          <h1 id="pricing-title">WebGrow SG&nbsp; - &nbsp;Pricing</h1>
        </div>
        <div className="pricing-page-content">
          <header className="pricing-intro">
            <h2>Simple monthly pricing. No big upfront bill.</h2>
            <p className="pricing-subtitle">Professional, SEO-ready websites for Singapore businesses. Hosting, maintenance and SEO foundation included.</p>
            <p className="pricing-explanation">
              Most agencies ask for $3,000 or more upfront - before your website has brought in a single enquiry. We do it differently: no big upfront bill. You pay one simple monthly fee, and we build, host, maintain and grow your website for you. If it stops working for your business, you are not stuck with a website you already paid thousands for.
            </p>
          </header>

          <div className="pricing-page-grid">
            {plans.map((plan) => (
              <article className={`pricing-page-card${plan.featured ? " is-featured" : ""}`} key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="pricing-page-description">{plan.description}</p>
                <p className="pricing-page-monthly">{plan.monthly}</p>
                <p className="pricing-page-annual">{plan.annual}</p>
                <ul>
                  {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <footer className="pricing-page-terms">
            <p>$0 upfront build. 12-month minimum term applies. Annual plans: pay for 10 months, get 12.</p>
            <p>Prices shown exclude GST. Google rankings cannot be guaranteed - anyone who promises specific rankings is not being honest.</p>
          </footer>
        </div>
      </section>
    </>
  );
}
