import React from 'react'
// import {NavLink} from 'react-router-dom'
const Hader = () => {
  return (
<div>


<header class="nav-wrapper">
        <div class="brand-box">
            <div class="brand-icon">🔥</div>
            star manufacturing
        </div>

        <nav class="nav-links" id="mobileMenu">
            <a href="index.html">Home</a>
            <a href="/product.html">Products</a>
            <a href="about.html">About</a>
            <a href="contant.html">Contact</a>
        </nav>

        <button class="quote-btn">Get a Quote</button>

        <div class="menu-toggle" onclick="toggleMenu()">☰</div>
    </header>



</div>

  )
}

export default Hader
