'use client';

import { Container } from 'react-bootstrap';

export default function Hero() {
  return (
    <section className="hero position-relative overflow-hidden">
      <Container>
        <div className="hero-inner d-flex align-items-center">
          <div className="hero-copy copy-panel text-center mx-auto">
            <div className="brand d-flex align-items-center justify-content-center gap-2 mb-2">
              <span className="brand-pop badge fs-6">POP MART</span>
              <span className="brand-sub fw-semibold text-white-50">Skullpanda</span>
            </div>
            <h1 className="display-3 fw-bold text-white mb-2 text-shadow">SKULLPANDA</h1>
          </div>
        </div>
      </Container>
      <div className="hero-dots d-flex gap-2 justify-content-center">
        <span />
        <span />
        <span />
      </div>
    </section>
  );
}
