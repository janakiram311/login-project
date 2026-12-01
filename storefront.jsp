<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#102923">
  <meta name="description" content="Shop thoughtfully chosen finds for every day at Northstar Market.">
  <title>Northstar Market | Good finds, delivered</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/storefront.css">
  <script src="js/storefront.js" defer></script>
</head>
<body>
  <div class="announcement">A little something extra: free delivery on orders over $50</div>
  <header class="site-header">
    <div class="header-main">
      <a class="wordmark" href="storefront.jsp" aria-label="Northstar Market home"><span class="mark">N</span><span>northstar<span class="wordmark-light">market</span></span></a>
      <form class="search" id="search-form" role="search">
        <label class="visually-hidden" for="search-input">Search products</label>
        <input id="search-input" type="search" placeholder="Search for something good" autocomplete="off">
        <button type="submit" aria-label="Search">⌕</button>
      </form>
      <div class="header-actions">
        <a class="account-link" href="login.jsp"><span class="action-overline">Welcome</span><strong>Sign in</strong></a>
        <a class="register-link" href="registration.jsp">Register</a>
        <button class="cart-trigger" id="cart-open" type="button" aria-label="Open basket"><span class="bag-icon" aria-hidden="true">▱</span><span class="cart-copy"><span class="action-overline">Your</span><strong>Basket <span id="cart-count" class="cart-count">0</span></strong></span></button>
      </div>
    </div>
    <nav class="category-nav" aria-label="Shop categories">
      <button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false">☰ <span>Categories</span></button>
      <div class="category-links" id="category-links">
        <button class="category-link is-active" data-category="All" type="button">Everything</button>
        <button class="category-link" data-category="Home" type="button">Home</button>
        <button class="category-link" data-category="Tech" type="button">Tech</button>
        <button class="category-link" data-category="Style" type="button">Style</button>
        <button class="category-link" data-category="Outdoors" type="button">Outdoors</button>
        <button class="category-link" data-category="Kitchen" type="button">Kitchen</button>
      </div>
      <a class="nav-note" href="#daily-finds">The good-stuff edit <span aria-hidden="true">↗</span></a>
    </nav>
  </header>

  <main>
    <section class="hero" aria-labelledby="hero-title">
      <img class="hero-image" src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2000&q=85" alt="Sunlit, thoughtfully furnished living room">
      <div class="hero-shade"></div>
      <div class="hero-copy">
        <p class="eyebrow">A brighter kind of everyday</p>
        <h1 id="hero-title">Good things<br>find their way <em>here.</em></h1>
        <p>Useful, beautiful, and just a little unexpected. Meet your next favorite thing.</p>
        <a class="button button-dark" href="#daily-finds">Explore the edit <span aria-hidden="true">→</span></a>
        <div class="hero-proof"><span class="proof-stars" aria-label="Five out of five stars">★★★★★</span><span>Loved by 12,000+ happy homes</span></div>
      </div>
      <div class="hero-caption"><span>01 / 04</span><span>Objects for slower mornings</span></div>
    </section>

    <section class="benefit-row" aria-label="Shopping benefits">
      <div><span class="benefit-symbol">↗</span><span><strong>Free delivery</strong><small>On orders over $50</small></span></div>
      <div><span class="benefit-symbol">◇</span><span><strong>Good quality, fairly priced</strong><small>Everyday favorites, made to last</small></span></div>
      <div><span class="benefit-symbol">↺</span><span><strong>Easy returns</strong><small>30 days to change your mind</small></span></div>
    </section>

    <section class="shop-section" id="daily-finds">
      <div class="section-heading">
        <div><p class="eyebrow">Picked for right now</p><h2>Find your next favorite</h2></div>
        <div class="shop-controls"><span id="results-count" aria-live="polite"></span><label class="visually-hidden" for="sort-select">Sort products</label><select id="sort-select"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></div>
      </div>
      <div class="active-filter" id="active-filter" hidden></div>
      <div class="product-grid" id="product-grid" aria-live="polite"></div>
      <p class="empty-state" id="empty-state" hidden>No finds match that search. Try another word or category.</p>
    </section>

    <section class="newsletter">
      <div><p class="eyebrow">The occasional good email</p><h2>Good finds, in your inbox.</h2><p>New arrivals, little rituals, and the things worth keeping.</p></div>
      <form id="newsletter-form"><label class="visually-hidden" for="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required><button class="button button-light" type="submit">Count me in <span aria-hidden="true">→</span></button></form>
    </section>
  </main>

  <footer class="site-footer"><a class="wordmark footer-mark" href="storefront.jsp"><span class="mark">N</span><span>northstar<span class="wordmark-light">market</span></span></a><span>Good things for the everyday.</span><span>© 2026 Northstar Market</span></footer>

  <div class="scrim" id="cart-scrim" hidden></div>
  <aside class="cart-drawer" id="cart-drawer" aria-labelledby="cart-title" aria-hidden="true">
    <div class="drawer-head"><div><p class="eyebrow">Your good finds</p><h2 id="cart-title">Your basket <span id="drawer-count">(0)</span></h2></div><button class="icon-button" id="cart-close" type="button" aria-label="Close basket">×</button></div>
    <div class="cart-items" id="cart-items"></div>
    <div class="cart-empty" id="cart-empty"><span class="empty-bag">▱</span><p>Your basket is taking a little breather.</p><button class="text-button" id="continue-shopping" type="button">Keep looking <span aria-hidden="true">→</span></button></div>
    <div class="cart-summary" id="cart-summary" hidden><div class="subtotal-line"><span>Subtotal</span><strong id="cart-subtotal">$0.00</strong></div><p>Shipping and taxes calculated at checkout.</p><button class="button button-dark checkout-button" id="checkout-button" type="button">Continue to checkout <span aria-hidden="true">→</span></button></div>
  </aside>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
</body>
</html>
