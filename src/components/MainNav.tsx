'use client';

import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap';

export default function MainNav() {
  return (
    <Navbar expand="lg" bg="white" className="border-bottom py-0">
      <Container className="align-items-center">
        {/* Center navigation links */}
        <Navbar.Collapse id="main-nav" className="justify-content-center order-2 order-lg-1">
          <Nav className="flex-row flex-wrap gap-3 py-2">
            <NavDropdown title="NEW & FEATURED" id="nav-new" renderMenuOnMount>
              <NavDropdown.Item href="/new">New Arrivals</NavDropdown.Item>
              <NavDropdown.Item href="/trending">Trending</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="CATEGORIES" id="nav-cat" renderMenuOnMount>
              <NavDropdown.Item href="/blind-boxes">Blind Boxes</NavDropdown.Item>
              <NavDropdown.Item href="/plush">Plush</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="CHARACTERS" id="nav-char" renderMenuOnMount>
              <NavDropdown.Item href="/characters/skullpanda">SKULLPANDA</NavDropdown.Item>
              <NavDropdown.Item href="/characters/molly">MOLLY</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="/store-pickup">STORE PICKUP</Nav.Link>
            <Nav.Link href="/campaigns/halloween" className="text-warning fw-semibold">
              HALLOWEEN CAMPAIGN
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>

        {/* Hamburger menu on the right */}
        <Navbar.Toggle
          aria-controls="main-nav"
          className="border-0 ms-auto order-1 order-lg-2"
        />
      </Container>
    </Navbar>
  );
}
