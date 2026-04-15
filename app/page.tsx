import Image from "next/image";

export default function Home() {
  return (
    <div className="intro-page">
      <header className="intro-nav">
        <a href="#" className="intro-logo">
          SK<span>A</span>PE
        </a>
        <nav className="intro-links" aria-label="Primary navigation">
          <a href="#">Home</a>
          <a href="#">Projects</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <main className="intro-hero">
        <div className="intro-backdrop" />
        <div className="intro-grid" />

        <div className="intro-cloud-layer" aria-hidden>
          <Image
            className="intro-cloud intro-cloud-left"
            src="/cloud.webp"
            alt=""
            width={1024}
            height={435}
            priority
          />
          <Image
            className="intro-cloud intro-cloud-right"
            src="/cloud.webp"
            alt=""
            width={1024}
            height={435}
          />
        </div>

        <section className="intro-content">
          <p className="intro-eyebrow">Design & Construction Studio · Chennai</p>
          <h1 className="intro-title">
            Find What
            <br />
            Moves You
          </h1>
          <p className="intro-subtitle">
            Expert architects. Real guidance. A clear path to your next
            signature space.
          </p>
          <div className="intro-actions">
            <a href="#" className="intro-btn intro-btn-solid">
              Start a Project
            </a>
            <a href="#" className="intro-btn intro-btn-outline">
              View Portfolio
            </a>
          </div>
        </section>

        <div className="intro-house-wrap" aria-hidden>
          <Image
            className="intro-house"
            src="/house.webp"
            alt=""
            width={1400}
            height={1245}
            priority
          />
        </div>
        <div className="intro-fade" />
      </main>
    </div>
  );
}
