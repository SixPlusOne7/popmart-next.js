'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Container, Form, FormControl } from 'react-bootstrap';

export default function HeaderBar() {
  return (
    <div className="header-bar py-2 border-bottom">
      <Container className="d-flex align-items-center gap-3 justify-content-between">
        <Form className="d-none d-md-flex flex-grow-1" role="search">
          <div className="search-wrap d-flex align-items-center w-100">
            <i className="bi bi-search me-2" aria-hidden />
            <FormControl
              type="search"
              placeholder="PEACH RIOT"
              className="border-0 bg-transparent flex-grow-1"
            />
          </div>
        </Form>

        <Link href="/" className="mx-auto mx-md-0 d-inline-flex align-items-center">
          <Image
            src="/popmart_logo.png"
            alt="POP MART"
            width={120}
            height={30}
            priority
            style={{ height: '30px', width: 'auto' }}
          />
        </Link>

        <div className="d-flex align-items-center gap-3 ms-md-auto">
          <i className="bi bi-headset" />
          <i className="bi bi-person" />
          <i className="bi bi-heart" />
          <i className="bi bi-bag" />
        </div>
      </Container>
    </div>
  );
}
