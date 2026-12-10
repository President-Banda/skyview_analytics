import { DeferredGallery } from './DeferredHomepage';

export default function MediaGallery() {
  return (
    <section id="media-gallery" aria-labelledby="gallery-heading" className="site-section overflow-hidden bg-slate-950 text-white">
      <div className="site-container">
        <div data-reveal="" className="section-header">
          <h2 id="gallery-heading" className="section-heading !text-white before:!bg-blue-400">Media Gallery</h2>
          <p className="section-intro !text-neutral-300">Live demos, training sessions, and the people who joined us.</p>
        </div>
        <div data-reveal=""><DeferredGallery /></div>
      </div>
    </section>
  );
}
