import { DeferredAffiliates } from './DeferredHomepage';

export default function Affiliates() {
  return (
    <section id="affiliates" aria-labelledby="affiliates-heading" className="site-section border-t border-slate-200 bg-blue-50/50">
      <div className="site-container">
        <div data-reveal="" className="section-header">
          <h2 id="affiliates-heading" className="section-heading">Affiliates</h2>
          <p className="section-intro">
            We bring in sister companies when a project needs expertise or capacity beyond our team. Written agreements guide how we work together and endorse one another.
          </p>
          <p className="mt-2 text-sm text-neutral-600">The carousel also includes sample profiles.</p>
        </div>
        <DeferredAffiliates />
      </div>
    </section>
  );
}
