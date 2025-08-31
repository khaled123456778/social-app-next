'use client'; 

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
let path = usePathname()
  let hamada = 555;

  return (
    <>
    <nav className="navbar">
      <Link href="/" className={`nav-link ${path==="/"?"active-link":""}`} >Home</Link>
      <Link href="/about" className={`nav-link ${path==="/about"?"active-link":""}`}>About</Link>
      <Link href={`/productsDetails/${hamada}`} className={`nav-link ${path===`/productsDetails/${hamada}`?"active-link":''}`}>
        Product Details
      </Link>
      <Link href={`/products`} className={`nav-link ${path===`/products`?"active-link":''}`}>
        Product
      </Link>
    </nav>
    </>
  );
}
