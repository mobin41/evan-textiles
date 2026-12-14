import { ArrowRight, BadgeCheck, Leaf, PackageCheck, Sparkles } from "lucide-react";
import { getDresses } from "@/src/lib/data";
import { Catalog } from "@/src/components/storefront/catalog";

export default async function HomePage() {
  const dresses = await getDresses();
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">The art of wearing well</span>
          <h1>Made slowly.<br />Worn <em>forever.</em></h1>
          <p className="hero-text">
            A considered collection of Indian textiles and everyday heirlooms.
            Handpicked for their craft, made to find a place in your story.
          </p>
          <div className="hero-actions">
            <a href="#collection" className="button-primary">Explore the collection <ArrowRight size={14} /></a>
            <a href="#our-story" className="text-link">Our story</a>
          </div>
          <div className="hero-note">Small batches · Thoughtful by nature</div>
        </div>
        <div className="hero-visual">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=90"
            alt="Artisan textile in a warm, sunlit studio"
            fetchPriority="high"
          />
          <span className="hero-stamp">Rooted<br />in craft<br />since 2018</span>
          <span className="hero-caption">A little more meaning in every thread.</span>
        </div>
      </section>

      <div className="benefits" aria-label="Our values">
        <div className="benefit"><Leaf size={19} /> Natural, considered fibres</div>
        <div className="benefit"><BadgeCheck size={19} /> Craft-first, always</div>
        <div className="benefit"><PackageCheck size={19} /> Carefully packed for you</div>
      </div>

      <Catalog dresses={dresses} />

      <section className="editorial-band">
        <Sparkles size={25} strokeWidth={1.2} />
        <div>
          <span className="eyebrow">The pieces we keep</span>
          <h2>Good things take time. Good clothes do too.</h2>
          <p>Made with respect for the hands, the materials and the moments that matter.</p>
        </div>
        <a href="#collection" className="text-link">Shop the edit <ArrowRight size={13} /></a>
      </section>
    </>
  );
}
