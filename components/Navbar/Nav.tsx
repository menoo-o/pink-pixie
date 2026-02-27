import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import './nav.css'

function NavSection() {
  return ( 
  <header className="site-header">
   <nav className="main-nav" aria-label="Primary navigation">
    {/* ================= ROW 1 ================= */}
    <div className="main-nav__marquee" aria-live="polite">
      <p className="marquee-text">
        Free shipping on orders over $100 — Limited time only
      </p>
    </div>

    {/* ================= ROW 2 ================= */}
    <div className="main-nav__top">
      {/* Logo */}
      <div className="nav-logo">
        <Link href="/" className="nav-logo__link" aria-label="Homepage">
          <Image
            src="/logo.png"
            alt="Brand Name"
            width={120}
            height={80}
            priority
            className="nav-logo__img"
          />
        </Link>
      </div>

      {/* Search */}
      <div className="nav-search">
        <form role="search" className="nav-search__form">
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <input
            id="site-search"
            type="search"
            placeholder="Search..."
            className="nav-search__input"
          />
        </form>
      </div>

      {/* Actions */}
      <div className="nav-actions">
        <Link href="/account" className="nav-actions__link">
          My Account
        </Link>

        <Link href="/cart" className="nav-actions__link" aria-label="Cart">
          Cart
        </Link>
      </div>
    </div>

    {/* ================= ROW 3 ================= */}
    <div className="main-nav__bottom">
      <ul className="nav-links">
        <li className="nav-links__item">
          <Link href="/shop">Shop</Link>
        </li>
        <li className="nav-links__item">
          <Link href="/collections">Collections</Link>
        </li>
        <li className="nav-links__item">
          <Link href="/new-arrivals">New Arrivals</Link>
        </li>
        <li className="nav-links__item">
          <Link href="/about">About</Link>
        </li>
        <li className="nav-links__item">
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
    </div>

  </nav>
 </header>

  )
}

export default NavSection