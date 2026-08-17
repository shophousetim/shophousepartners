import PartnerForm from "@/components/PartnerForm";

const results = [
  {
    kicker: "BORG RISE AGENCY",
    stat: "110,000",
    title: "Impressions From One Video",
    description:
      "Generated 110,000 impressions from affiliates and creators for Borg Rise Agency from a single video, putting the brand directly in front of a highly relevant social commerce audience.",
    href: "https://www.youtube.com/watch?v=2DWa6seykNM&t=187s",
    cta: "View Campaign ↗",
    featured: true,
  },
  {
    kicker: "CREATOR EDUCATION",
    stat: "$30K",
    title: "Sales in the First Day",
    description:
      "Generated $30,000 in first-day sales for a creator group coaching program.",
  },
  {
    kicker: "GOLI NUTRITION",
    stat: "Millions",
    title: "Organic Impressions Per Month",
    description:
      "Delivered millions of organic impressions per month for Goli Nutrition through a long-term ambassador relationship spanning more than one year.",
  },
  {
    kicker: "GLOBAL AFFILIATE ACCESS",
    stat: "5+ Markets",
    title: "Reach to Top International Affiliates",
    description:
      "Shop House Media reaches leading TikTok Shop affiliates across Germany, France, the United Kingdom, Mexico, the United States and additional social commerce markets.",
  },
  {
    kicker: "TIKTOK SHOP EDUCATION COMMUNITY",
    stat: "Thousands",
    title: "Leads From One TikTok Post",
    description:
      "Generated thousands of leads for a TikTok Shop educational community from a single TikTok post, demonstrating the conversion power of a highly targeted social commerce audience.",
  },
  {
    kicker: "MAVWICKS FRAGRANCES",
    stat: "87,000",
    title: "Long-Form YouTube Views",
    description:
      "Generated 87,000 views on a long-form YouTube feature for Mavwicks Fragrances, putting the brand in front of a highly relevant social commerce audience.",
    href: "https://www.youtube.com/watch?v=B3NAn4JuF58&t=75s",
    cta: "Watch the Feature ↗",
  },
  {
    kicker: "INDUSTRY ACCESS",
    stat: "Gary Vee",
    title: "Connected Top TikTok Shop Affiliates",
    description:
      "Helped connect leading TikTok Shop affiliates with Gary Vaynerchuk, creating direct access between top social commerce talent and one of the most recognized voices in business and media.",
    href: "https://www.youtube.com/watch?v=gn26-8lCHJg&t=47s",
    cta: "Watch the Moment ↗",
  },
  {
    kicker: "SHOP SHARK",
    stat: "Launch",
    title: "TikTok Shop Affiliate Reach",
    description:
      "Helped Shop Shark launch into the TikTok Shop affiliate ecosystem and build awareness with high-intent creators.",
  },
];

export default function Home() {
  return (
    <>
      <div className="noise" />

      <header className="nav">
        <a className="brand" href="#top" aria-label="Shop House Media home">
          <span className="brand-mark">SH</span>
          <span className="brand-copy">SHOP HOUSE <b>MEDIA</b></span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#why">Why Shop House</a>
          <a href="#social-audience">Audience</a>
          <a href="#results">Results</a>
          <a href="#partnerships">Partnerships</a>
          <a href="#apply" className="nav-cta">Apply to Partner</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="eyebrow">THE MEDIA LAYER OF SOCIAL COMMERCE</div>
          <h1>Put your brand in front of the people who <span>move product.</span></h1>
          <p className="hero-sub">
            Shop House Media partners with select brands that want more than impressions. We create premium media around leading founders, affiliates, creators and operators shaping the social commerce economy.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#apply">Apply for a Partnership</a>
            <a className="button ghost" href="#partnerships">Explore Partnership Formats</a>
          </div>

          <div className="hero-proof">
            <div className="proof-card"><strong>384K+</strong><span>Shop House Media audience</span></div>
            <div className="proof-card"><strong>$30K</strong><span>first-day program sales</span></div>
            <div className="proof-card"><strong>Millions</strong><span>organic Goli impressions per month</span></div>
            <div className="proof-card"><strong>1,000</strong><span>creator applications from one organic mention</span></div>
          </div>
        </section>

        <section className="ticker" aria-label="Partnership categories">
          <div className="ticker-track">
            <span>BRAND STORYTELLING</span><i>✦</i><span>PODCAST INTEGRATIONS</span><i>✦</i><span>FOUNDER MEDIA</span><i>✦</i><span>SOCIAL COMMERCE</span><i>✦</i><span>IRL EVENTS</span><i>✦</i><span>CREATOR DISTRIBUTION</span><i>✦</i><span>BRAND STORYTELLING</span><i>✦</i>
          </div>
        </section>

        <section id="why" className="section split">
          <div>
            <div className="eyebrow">WHY SHOP HOUSE</div>
            <h2>An audience with the power to buy—and the power to sell.</h2>
          </div>
          <div className="body-copy">
            <p>Most media audiences can purchase a product. Ours includes entrepreneurs, high-performing creators, affiliates and brand operators who can purchase it, recommend it, build content around it, or start moving volume immediately.</p>
            <p>That makes Shop House valuable in a different way: the right exposure can reach both the customer and the operator capable of becoming your next distribution channel.</p>
          </div>
        </section>

        <section id="social-audience" className="section social-audience">
          <div className="section-head">
            <div>
              <div className="eyebrow">SHOP HOUSE MEDIA AUDIENCE</div>
              <h2>Built natively inside the social commerce ecosystem.</h2>
            </div>
            <p>@shophousemedia reaches a concentrated audience of TikTok Shop creators, affiliates, founders, agencies and operators across the platforms where social commerce conversations happen every day—including leading affiliates in the United States, Germany, France, the United Kingdom, Mexico and beyond.</p>
          </div>

          <div className="platform-grid">
            <article className="platform-card"><span className="platform-name">Instagram</span><strong>181K</strong><p>followers</p><a href="https://www.instagram.com/shophousemedia/" target="_blank" rel="noopener noreferrer">@shophousemedia ↗</a></article>
            <article className="platform-card"><span className="platform-name">TikTok</span><strong>175.7K</strong><p>followers</p><a href="https://www.tiktok.com/@shophousemedia" target="_blank" rel="noopener noreferrer">@shophousemedia ↗</a></article>
            <article className="platform-card"><span className="platform-name">YouTube</span><strong>27.9K</strong><p>subscribers</p><a href="https://www.youtube.com/@shophousemedia" target="_blank" rel="noopener noreferrer">@shophousemedia ↗</a></article>
            <article className="platform-card platform-card-total"><span className="platform-name">Combined Audience</span><strong>384K+</strong><p>followers & subscribers</p><span className="platform-note">Across Shop House Media-owned social channels</span></article>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div><div className="eyebrow">THE AUDIENCE</div><h2>Built around people who make commerce happen.</h2></div>
            <p>Not passive viewers. Operators, sellers, founders and high-intent creators.</p>
          </div>
          <div className="grid-4">
            <article className="audience-card"><span>01</span><h3>Top Affiliates</h3><p>Creators already generating meaningful GMV and looking for the next winning product.</p></article>
            <article className="audience-card"><span>02</span><h3>Brand Founders</h3><p>Operators actively investing in growth, creator acquisition, software and infrastructure.</p></article>
            <article className="audience-card"><span>03</span><h3>Agencies & Operators</h3><p>Decision-makers who influence spend, partnerships, creator strategy and performance.</p></article>
            <article className="audience-card"><span>04</span><h3>Ambitious Creators</h3><p>A fast-growing audience learning how to turn content into a durable business.</p></article>
          </div>
        </section>

        <section id="results" className="section results-section">
          <div className="section-head">
            <div><div className="eyebrow">SELECTED RESULTS</div><h2>Proof that the right audience creates real business outcomes.</h2></div>
            <p>Shop House Media has helped brands, agencies and creator-focused companies reach the social commerce operators most capable of taking action.</p>
          </div>

          <div className="results-grid">
            {results.map((result) => (
              <article key={result.kicker} className={`result-card${result.featured ? " result-card-large" : ""}`}>
                <span className="result-kicker">{result.kicker}</span>
                <strong>{result.stat}</strong>
                <h3>{result.title}</h3>
                <p>{result.description}</p>
                {result.href && <a className="text-link" href={result.href} target="_blank" rel="noopener noreferrer">{result.cta}</a>}
              </article>
            ))}
          </div>

          <div className="testimonial-card">
            <div className="testimonial-meta">
              <span className="eyebrow gold">PARTNER TESTIMONIAL</span>
              <h3>Nowadays Media</h3>
              <p>KASPAR POVILANSKAS<br /><span>COFOUNDER</span></p>
              <a href="https://www.nowadays.media" target="_blank" rel="noopener noreferrer">nowadays.media ↗</a>
            </div>
            <blockquote className="testimonial-quote">
              “Shop House Media created a real, measurable spike for us. After one of our creators organically mentioned Nowadays on the podcast, our branded search traffic jumped roughly 3-5x, with daily search clicks spiking from our normal single-digit/low-teens range to 40+ clicks in a day. More importantly, the traffic converted. In the days after the episode, we saw 1,000 inbound creator applications from one organic mention, and over half of that cohort booked calls with our team (we expect that number to be closer to 90% by the time this is all done). The quality was the best part: these were serious TikTok Shop creators who already understood what we did because they trusted the conversation on Shop House. It was one of the clearest examples we’ve seen of the right creator audience turning into real pipeline.”
            </blockquote>
          </div>
        </section>

        <section id="partnerships" className="section dark-panel">
          <div className="section-head">
            <div><div className="eyebrow gold">PARTNERSHIP FORMATS</div><h2>Designed for brands that want to become part of the conversation.</h2></div>
            <p>Every partnership is structured around fit, objectives, creative integration and duration.</p>
          </div>

          <div className="partnership-grid">
            <article className="partnership-card featured"><div className="card-top"><span className="pill">FLAGSHIP</span><span>01</span></div><h3>Strategic Media Partner</h3><p>Long-term integration across Shop House Media for brands that want category ownership, consistent exposure and strategic alignment.</p><ul><li>Recurring podcast integrations</li><li>Short-form social distribution</li><li>Custom brand storytelling</li><li>Founder / executive positioning</li><li>Event and ecosystem opportunities</li><li>Strategic creative collaboration</li></ul></article>
            <article className="partnership-card"><div className="card-top"><span className="pill subtle">MEDIA</span><span>02</span></div><h3>Content Partnership</h3><p>High-impact campaigns built around premium interviews, short-form content and native product integration.</p><ul><li>Podcast sponsorships</li><li>Sponsored social video</li><li>Custom episodic concepts</li><li>Launch amplification</li></ul></article>
            <article className="partnership-card"><div className="card-top"><span className="pill subtle">IRL</span><span>03</span></div><h3>Experience Partner</h3><p>Put your brand inside high-value rooms and moments with leading social commerce operators.</p><ul><li>Private dinners</li><li>Creator activations</li><li>Shop House events</li><li>On-site media capture</li></ul></article>
          </div>
          <div className="private-pricing"><span>Partnership investment is private.</span><p>We do not publish a rate card. Scope and investment are discussed after qualification.</p></div>
        </section>

        <section className="section manifesto">
          <div className="quote-mark">“</div>
          <blockquote>We are not selling access to random impressions. We are building relationships between brands and the people shaping the next era of social commerce.</blockquote>
          <div className="signature">SHOP HOUSE MEDIA</div>
        </section>

        <section className="section process">
          <div className="section-head"><div><div className="eyebrow">HOW IT WORKS</div><h2>Selective by design.</h2></div><p>We prioritize fit over volume and long-term relationships over one-off placements.</p></div>
          <div className="process-grid">
            <div className="process-step"><b>01</b><h3>Apply</h3><p>Tell us about the brand, objectives, budget, timeline and partnership type.</p></div>
            <div className="process-step"><b>02</b><h3>Qualify</h3><p>Our team reviews fit, category alignment, decision-maker status and strategic potential.</p></div>
            <div className="process-step"><b>03</b><h3>Build</h3><p>Qualified brands receive a tailored partnership structure instead of a generic package.</p></div>
            <div className="process-step"><b>04</b><h3>Launch</h3><p>We integrate the brand into premium media, distribution and experiences with clear deliverables.</p></div>
          </div>
        </section>

        <section id="apply" className="section application">
          <div className="apply-copy">
            <div className="eyebrow gold">PARTNER WITH SHOP HOUSE</div>
            <h2>Want your brand inside the room?</h2>
            <p>Complete the partnership application. If there is a strong fit, our team will reach out to discuss the right structure.</p>
            <div className="fit-note"><strong>Best fit:</strong> established brands, funded companies, platforms, software, consumer products, agencies and services with meaningful marketing budgets.</div>
          </div>
          <PartnerForm />
        </section>
      </main>

      <footer className="footer">
        <div className="brand footer-brand"><span className="brand-mark">SH</span><span className="brand-copy">SHOP HOUSE <b>MEDIA</b></span></div>
        <p>Premium media for the social commerce economy.</p>
        <div className="footer-links"><a href="#top">Home</a><a href="#partnerships">Partnerships</a><a href="#apply">Apply</a></div>
        <small>© 2026 Shop House Media. All rights reserved.</small>
      </footer>
    </>
  );
}
