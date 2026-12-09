import { useEffect, useRef, useState } from 'react';
import { siteContent as content } from './site-content.js';

const imagePath = name => import.meta.env.BASE_URL + 'images/' + name;
const priceFormatter = new Intl.NumberFormat('ja-JP');
const price = priceFormatter.format(content.offer.price);
const priceText = price + '円（' + content.offer.taxLabel + '）';

function Lines({ lines }) {
  return lines.map(line => <span key={line}>{line}</span>);
}

function Photo({ image, priority = false }) {
  return (
    <img src={imagePath(image.src)} alt={image.alt} loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined} />
  );
}

function SampleLink({ item, onSample }) {
  if (item.url) return <a className="button button--outline" href={item.url}>{item.label}</a>;
  return (
    <button className="button button--outline" type="button" aria-haspopup="dialog"
      onClick={() => onSample(item)}>
      {item.label}（見本）
    </button>
  );
}

function revealImages() {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const image = entry.target;
      observer.unobserve(image);
      image.loading = 'eager';
      image.decode().catch(() => {}).finally(() => {
        image.classList.remove('image-reveal-pending');
        image.classList.add('image-reveal-active');
      });
    }
  });

  document.querySelectorAll('main img').forEach(image => {
    image.classList.add('image-reveal-pending');
    observer.observe(image);
  });
}

export function App() {
  useEffect(revealImages, []);
  const dialog = useRef(null);
  const [notice, setNotice] = useState(null);

  function openSample(item) {
    setNotice(item);
    dialog.current.showModal();
  }

  return (
    <>
      <a className="skip-link" href="#main">本文へ移動する</a>
      <header className="site-header"><div className="shell">{content.brand}</div></header>
      <main id="main">
        <section className="hero photo-panel" aria-labelledby="hero-title">
          <Photo image={content.images.hero} priority />
          <div className="shell hero-content">
            <h1 id="hero-title"><Lines lines={content.hero.title} /></h1>
            <p className="hero-description">{content.hero.description}</p>
            <div className="hero-actions">
              <p className="hero-price">{content.offer.name} {priceText}</p>
              <a className="button" href="#menu">{content.menu.label}</a>
              <SampleLink item={content.booking} onSample={openSample} />
              {!content.booking.url && <p className="small-copy">{content.booking.note}</p>}
            </div>
          </div>
        </section>

        <section aria-labelledby="interior-title">
          <div className="shell section-heading">
            <h2 id="interior-title">{content.interior.title}</h2>
          </div>
          <div className="interior photo-panel">
            <Photo image={content.images.interior} />
            <div className="shell photo-caption"><p><Lines lines={content.interior.caption} /></p></div>
          </div>
        </section>

        <section className="shell section-block" id="menu" aria-labelledby="menu-title">
          <h2 id="menu-title">{content.menu.title}</h2>
          <div className="menu-item">
            <Photo image={content.images.menu} />
            <div>
              <h3>{content.offer.name}</h3>
              <p className="menu-price"><strong>{price}円</strong>（{content.offer.taxLabel}）</p>
            </div>
          </div>
          {content.menuExtras.map(item => (
            <div className="menu-item--stacked" key={item.name}>
              <Photo image={item.image} />
              <h3>{item.name}</h3>
              <p className="menu-price"><strong>{priceFormatter.format(item.price)}円</strong>（{content.offer.taxLabel}）</p>
            </div>
          ))}
          <a className="access-link" href="#access">{content.location.accessLabel}<span aria-hidden="true"> ›</span></a>
        </section>

        <section className="shell section-block" id="access" aria-labelledby="access-title">
          <h2 id="access-title">{content.location.title}</h2>
          <p className="hours"><span>{content.location.hours}</span><span>{content.location.closedDays}</span></p>
          {content.location.address && <p>{content.location.address}</p>}
          {content.location.mapEmbedUrl ? (
            <iframe className="map" src={content.location.mapEmbedUrl} title={content.location.title}
              loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
          ) : (
            <figure className="sample-map">
              <img src={imagePath(content.images.map.src)} alt="" loading="lazy" />
              <figcaption>{content.location.area} · {content.location.mapLabel}。{content.location.mapNote}</figcaption>
            </figure>
          )}
          <div className="social-links">
            {content.socials.map(item => <SampleLink key={item.label} item={item} onSample={openSample} />)}
          </div>
        </section>

        <section className="closing photo-panel" aria-labelledby="closing-title">
          <Photo image={content.images.closing} />
          <div className="closing-copy">
            <h2 id="closing-title"><Lines lines={content.closing.title} /></h2>
            <a className="button" href="#menu">{content.menu.label}</a>
          </div>
        </section>
      </main>
      <dialog ref={dialog} className="sample-dialog" aria-labelledby="notice-title" aria-describedby="notice-copy">
        <h2 id="notice-title">{notice?.label}（見本）</h2>
        <p id="notice-copy">{notice?.notice}</p>
        <form method="dialog"><button className="button" type="submit" autoFocus>閉じる</button></form>
      </dialog>
    </>
  );
}
