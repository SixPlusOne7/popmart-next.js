'use client';

import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="site-footer mt-5 py-5 text-light">
      <Container>
        <Row className="footer-links justify-content-center text-center flex-nowrap">
          <Col xs="auto" className="footer-col">
            <div className="title fw-semibold mb-2">Support</div>
            <ul className="list-unstyled mb-0">
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/shipping-returns">Shipping &amp; Returns</a></li>
              <li><a href="/track-order">Track your order</a></li>
            </ul>
          </Col>
          <Col xs="auto" className="footer-col">
            <div className="title fw-semibold mb-2">About</div>
            <ul className="list-unstyled mb-0">
              <li><a href="/artists">Artists</a></li>
              <li><a href="/about">About POP MART</a></li>
              <li><a href="/careers">Careers</a></li>
            </ul>
          </Col>
          <Col xs="auto" className="footer-col">
            <div className="title fw-semibold mb-2">Shop</div>
            <ul className="list-unstyled mb-0">
              <li><a href="/launch-calendar">Launch Calendar</a></li>
              <li><a href="/trending">Trending</a></li>
              <li><a href="/accessories">Accessories</a></li>
            </ul>
          </Col>
        </Row>

        <div className="divider my-4" />

        <Row className="text-center small">
          <div className="d-flex justify-content-center align-items-center gap-2">
            <div>©</div>
            <div>{new Date().getFullYear()}</div>
            <div>POP MART (Demo)</div>
          </div>
        </Row>
      </Container>
    </footer>
  );
}
