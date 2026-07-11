(function () {
  "use strict";

  var data = window.STEAMPOINT_CONTENT;
  var page = document.body.dataset.page || "";
  var CART_KEY = "steampoint_cart_v1";
  var memoryCart = [];
  var revealObserver = null;

  if (!data || !data.site) {
    document.body.innerHTML =
      '<main class="section"><div class="container empty-state"><span class="empty-icon">!</span><h1>Obsah webu se nepodařilo načíst</h1><p>Zkontroluj soubor <strong>assets/js/content.js</strong>.</p><a class="button button-primary" href="index.html">Zkusit znovu</a></div></main>';
    return;
  }

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function escapeHTML(value) {
    var entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return entities[character];
    });
  }

  function safeExternalUrl(value) {
    try {
      var url = new URL(String(value || ""), window.location.href);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function safeImage(value) {
    var image = String(value || "");
    if (/^[a-z0-9_./-]+$/i.test(image) || /^https:\/\//i.test(image)) {
      return escapeHTML(image);
    }
    return "assets/images/logo-mark.svg";
  }

  function normalizeText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("cs");
  }

  function formatPrice(amount) {
    var value = Number(amount);
    if (!Number.isFinite(value)) value = 0;
    return new Intl.NumberFormat(data.site.locale || "cs-CZ", {
      style: "currency",
      currency: data.site.currency || "CZK",
      maximumFractionDigits: 0
    }).format(value);
  }

  function formatNumber(value) {
    return new Intl.NumberFormat(data.site.locale || "cs-CZ").format(Number(value) || 0);
  }

  function formatDate(value) {
    var date = new Date(String(value || ""));
    if (Number.isNaN(date.getTime())) return "Neuvedeno";
    return new Intl.DateTimeFormat(data.site.locale || "cs-CZ", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  }

  function productCategory(id) {
    return data.productCategories.find(function (category) {
      return category.id === id;
    });
  }

  function downloadCategory(id) {
    return data.downloadCategories.find(function (category) {
      return category.id === id;
    });
  }

  function icon(name) {
    var common = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    var icons = {
      cart: '<svg ' + common + '><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L20.4 8H6.1"/><circle cx="9.5" cy="19.5" r="1"/><circle cx="17.5" cy="19.5" r="1"/></svg>',
      discord: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.5 5.3A16.3 16.3 0 0 0 15.4 4l-.5 1a15 15 0 0 0-5.8 0l-.5-1a16 16 0 0 0-4.1 1.3C1.9 9.1 1.2 12.8 1.5 16.4A16.6 16.6 0 0 0 6.6 19l1.2-1.7-1.8-.9.4-.3c3.5 1.6 7.6 1.6 11.1 0l.5.3-1.9.9 1.2 1.7a16.6 16.6 0 0 0 5.1-2.6c.4-4.2-.7-7.9-2.9-11.1ZM8.9 14.2c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 1.9 1 1.9 2.2-.9 2.2-1.9 2.2Zm6.2 0c-1 0-1.9-1-1.9-2.2s.9-2.2 1.9-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2Z"/></svg>',
      layout: '<svg ' + common + '><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M9 10h12"/></svg>',
      broadcast: '<svg ' + common + '><path d="M8.5 8.5a5 5 0 0 0 0 7M5.5 5.5a9 9 0 0 0 0 13M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/><circle cx="12" cy="12" r="1.7"/></svg>',
      users: '<svg ' + common + '><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
      spark: '<svg ' + common + '><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/></svg>',
      image: '<svg ' + common + '><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
      archive: '<svg ' + common + '><path d="M4 7v13h16V7M3 3h18v4H3zM9 11h6"/></svg>',
      plus: '<svg ' + common + '><path d="M12 5v14M5 12h14"/></svg>',
      bag: '<svg ' + common + '><path d="M6 8h12l1 13H5L6 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>'
    };
    return icons[name] || icons.spark;
  }

  function updateMetaDescription(description) {
    var meta = $('meta[name="description"]');
    if (meta && description) meta.setAttribute("content", String(description).slice(0, 160));
  }

  function renderHeader() {
    var target = $("[data-site-header]");
    if (!target) return;

    var activeGroup =
      page === "product" ? "market" :
      page === "file" ? "downloads" :
      page === "checkout" ? "cart" :
      page;
    var discord = safeExternalUrl(data.site.discordUrl) || "https://discord.com/";

    function navLink(id, href, label) {
      var active = activeGroup === id;
      return '<a class="nav-link' + (active ? " is-active" : "") + '" href="' + href + '"' + (active ? ' aria-current="page"' : "") + ">" + label + "</a>";
    }

    target.innerHTML =
      '<nav class="nav-shell" aria-label="Hlavní navigace">' +
        '<a class="brand" href="index.html" aria-label="SteamPoint – Homepage">' +
          '<img src="assets/images/logo-mark.svg" width="38" height="38" alt="">' +
          '<span class="brand-text">Steam<em>Point</em></span>' +
        "</a>" +
        '<div class="nav-menu" id="main-menu">' +
          navLink("home", "index.html", "Homepage") +
          navLink("market", "market.html", "Market") +
          navLink("downloads", "downloads.html", "Downloads / ZIP") +
        "</div>" +
        '<div class="nav-actions">' +
          '<a class="header-discord" href="' + escapeHTML(discord) + '" target="_blank" rel="noopener noreferrer" aria-label="Připojit se na Discord">' +
            icon("discord") + '<span class="discord-label">Join Discord</span>' +
          "</a>" +
          '<a class="cart-link' + (activeGroup === "cart" ? " is-active" : "") + '" href="cart.html" aria-label="Otevřít nákupní košík">' +
            icon("cart") + '<span class="cart-count" data-cart-count>0</span>' +
          "</a>" +
          '<button class="nav-toggle" type="button" aria-controls="main-menu" aria-expanded="false" aria-label="Otevřít navigaci"><span></span></button>' +
        "</div>" +
      "</nav>";

    var toggle = $(".nav-toggle", target);
    var menu = $(".nav-menu", target);

    function closeMenu() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Otevřít navigaci");
      document.body.classList.remove("nav-open");
    }

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Otevřít navigaci" : "Zavřít navigaci");
      menu.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-open", !open);
    });

    $$("a", menu).forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeMenu();
    });

    function updateHeaderState() {
      target.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }

  function renderFooter() {
    var target = $("[data-site-footer]");
    if (!target) return;
    var year = new Date().getFullYear();
    var discord = safeExternalUrl(data.site.discordUrl) || "https://discord.com/";
    target.innerHTML =
      '<div class="container footer-main">' +
        '<div class="footer-brand">' +
          '<a class="brand" href="index.html"><img src="assets/images/logo-mark.svg" width="38" height="38" alt=""><span class="brand-text">Steam<em>Point</em></span></a>' +
          "<p>" + escapeHTML(data.site.description) + "</p>" +
        "</div>" +
        '<div class="footer-column"><h2>Navigace</h2><ul class="footer-links">' +
          '<li><a href="index.html">Homepage</a></li><li><a href="market.html">Market</a></li><li><a href="downloads.html">Downloads</a></li><li><a href="cart.html">Košík</a></li>' +
        "</ul></div>" +
        '<div class="footer-column"><h2>Obsah</h2><ul class="footer-links">' +
          '<li><a href="market.html?category=ui-kits">UI balíčky</a></li><li><a href="market.html?category=stream-assets">Stream grafika</a></li><li><a href="downloads.html">ZIP soubory</a></li>' +
        "</ul></div>" +
        '<div class="footer-column"><h2>Komunita</h2><div class="footer-community"><p>Přidej se k nám a měj přehled o novém obsahu.</p><a class="text-link" href="' + escapeHTML(discord) + '" target="_blank" rel="noopener noreferrer">Join Discord <span aria-hidden="true">↗</span></a></div></div>' +
      "</div>" +
      '<div class="container footer-bottom"><p>© ' + year + " " + escapeHTML(data.site.name) + '. Všechna práva vyhrazena.</p><p>Originální projekt • Není spojen s platformou Steam</p></div>';
  }

  function connectDiscordLinks() {
    var discord = safeExternalUrl(data.site.discordUrl) || "https://discord.com/";
    $$(".discord-link").forEach(function (link) {
      link.href = discord;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  function readCart() {
    try {
      var parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(parsed)) return [];
      var merged = {};
      parsed.forEach(function (item) {
        var id = String(item && item.productId || "");
        var productExists = data.products.some(function (product) { return product.id === id; });
        var quantity = Math.floor(Number(item && item.quantity));
        if (!productExists || !Number.isFinite(quantity) || quantity < 1) return;
        merged[id] = Math.min(99, (merged[id] || 0) + quantity);
      });
      memoryCart = Object.keys(merged).map(function (id) {
        return { productId: id, quantity: merged[id] };
      });
      return memoryCart.slice();
    } catch (error) {
      return memoryCart.slice();
    }
  }

  function writeCart(cart) {
    memoryCart = cart.slice();
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      /* Košík zůstane funkční v rámci aktuální stránky i bez LocalStorage. */
    }
    updateCartCount(true);
  }

  function cartCount() {
    return readCart().reduce(function (total, item) {
      return total + item.quantity;
    }, 0);
  }

  function updateCartCount(animate) {
    var count = cartCount();
    $$("[data-cart-count]").forEach(function (badge) {
      badge.textContent = String(count);
      badge.closest("a").setAttribute("aria-label", "Otevřít nákupní košík – " + count + (count === 1 ? " položka" : count >= 2 && count <= 4 ? " položky" : " položek"));
      if (animate) {
        badge.classList.remove("bump");
        void badge.offsetWidth;
        badge.classList.add("bump");
      }
    });
  }

  function addToCart(productId, quantity) {
    var product = data.products.find(function (item) { return item.id === productId; });
    if (!product) return;
    var amount = Math.max(1, Math.min(99, Math.floor(Number(quantity) || 1)));
    var cart = readCart();
    var existing = cart.find(function (item) { return item.productId === productId; });
    if (existing) {
      existing.quantity = Math.min(99, existing.quantity + amount);
    } else {
      cart.push({ productId: productId, quantity: amount });
    }
    writeCart(cart);
    showToast("Přidáno do košíku", product.name);
  }

  function setCartQuantity(productId, quantity) {
    var amount = Math.max(1, Math.min(99, Math.floor(Number(quantity) || 1)));
    var cart = readCart();
    var item = cart.find(function (entry) { return entry.productId === productId; });
    if (!item) return;
    item.quantity = amount;
    writeCart(cart);
  }

  function removeFromCart(productId) {
    var product = data.products.find(function (item) { return item.id === productId; });
    var cart = readCart().filter(function (item) { return item.productId !== productId; });
    writeCart(cart);
    if (product) showToast("Odebráno z košíku", product.name);
  }

  function showToast(title, message) {
    var region = $(".toast-region");
    if (!region) return;
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = '<span class="toast-icon">✓</span><div><strong>' + escapeHTML(title) + "</strong><span>" + escapeHTML(message) + "</span></div>";
    region.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add("is-visible");
    });
    window.setTimeout(function () {
      toast.classList.remove("is-visible");
      window.setTimeout(function () { toast.remove(); }, 320);
    }, 2800);
  }

  function renderProductCard(product, shouldReveal) {
    var category = productCategory(product.categoryId);
    return (
      '<article class="product-card' + (shouldReveal ? " reveal" : "") + '">' +
        '<a class="product-image-link" href="product.html?id=' + encodeURIComponent(product.id) + '" aria-label="Detail produktu ' + escapeHTML(product.name) + '">' +
          '<img class="product-image" src="' + safeImage(product.image) + '" alt="' + escapeHTML(product.name) + '" width="800" height="540" loading="lazy">' +
          (product.badge ? '<span class="product-badge">' + escapeHTML(product.badge) + "</span>" : "") +
        "</a>" +
        '<div class="product-content">' +
          '<span class="product-category">' + escapeHTML(category ? category.name : "Ostatní") + "</span>" +
          '<h3><a href="product.html?id=' + encodeURIComponent(product.id) + '">' + escapeHTML(product.name) + "</a></h3>" +
          '<p class="product-description">' + escapeHTML(product.shortDescription) + "</p>" +
          '<div class="product-card-bottom">' +
            '<span class="price">' + formatPrice(product.price) + " <small>jednorázově</small></span>" +
            '<div class="card-actions">' +
              '<a class="details-link" href="product.html?id=' + encodeURIComponent(product.id) + '" aria-label="Otevřít detail ' + escapeHTML(product.name) + '"><span aria-hidden="true">→</span></a>' +
              '<button class="icon-button" type="button" data-add-to-cart="' + escapeHTML(product.id) + '" aria-label="Přidat ' + escapeHTML(product.name) + ' do košíku">' + icon("plus") + "</button>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderDownloadCard(file) {
    var category = downloadCategory(file.categoryId);
    return (
      '<article class="download-card reveal">' +
        '<a class="download-thumb" href="file.html?id=' + encodeURIComponent(file.id) + '" aria-label="Detail souboru ' + escapeHTML(file.name) + '">' +
          '<img src="' + safeImage(file.image) + '" alt="' + escapeHTML(file.name) + '" width="800" height="540" loading="lazy">' +
          '<span class="file-type">' + escapeHTML(file.fileType || "ZIP") + "</span>" +
        "</a>" +
        '<div class="download-card-body">' +
          '<div class="download-meta"><span class="size">' + escapeHTML(file.sizeLabel) + "</span><span>" + escapeHTML(category ? category.name : "Ostatní") + "</span></div>" +
          '<h3><a href="file.html?id=' + encodeURIComponent(file.id) + '">' + escapeHTML(file.name) + "</a></h3>" +
          "<p>" + escapeHTML(file.shortDescription) + "</p>" +
          '<div class="download-card-bottom"><a class="text-link" href="file.html?id=' + encodeURIComponent(file.id) + '">Zobrazit detail <span aria-hidden="true">→</span></a><span class="downloads-number">↓ ' + formatNumber(file.downloadCount) + " stažení</span></div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderNotFound(target, type) {
    var isProduct = type === "product";
    target.innerHTML =
      '<div class="empty-state not-found-state">' +
        '<span class="empty-icon">?</span>' +
        "<h1>" + (isProduct ? "Produkt nebyl nalezen" : "Soubor nebyl nalezen") + "</h1>" +
        "<p>Odkaz je neplatný nebo byla položka z nabídky odstraněna.</p>" +
        '<a class="button button-primary" href="' + (isProduct ? "market.html" : "downloads.html") + '">Zpět na ' + (isProduct ? "Market" : "Downloads") + "</a>" +
      "</div>";
    document.title = (isProduct ? "Produkt nenalezen" : "Soubor nenalezen") + " — SteamPoint";
  }

  function setupReveal() {
    var items = $$(".reveal:not(.reveal-bound)");
    if (!items.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-visible", "reveal-bound"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -30px" });
    }
    items.forEach(function (item, index) {
      item.classList.add("reveal-bound");
      item.style.transitionDelay = Math.min(index % 4, 3) * 55 + "ms";
      revealObserver.observe(item);
    });
  }

  function setText(selector, value) {
    var element = $(selector);
    if (element) element.textContent = value || "";
  }

  function initHome() {
    var home = data.homepage;
    setText("[data-home-eyebrow]", home.eyebrow);
    setText("[data-home-title]", home.title);
    setText("[data-home-title-accent]", home.titleAccent);
    setText("[data-home-description]", home.description);
    setText("[data-home-trust]", home.trustNote);
    setText("[data-home-about-eyebrow]", home.aboutEyebrow);
    setText("[data-home-about-title]", home.aboutTitle);
    setText("[data-home-about-text]", home.aboutText);

    var stats = $("[data-home-stats]");
    if (stats) {
      stats.innerHTML = (home.stats || []).map(function (stat) {
        return '<div class="stat-item"><span class="stat-value">' + escapeHTML(stat.value) + '</span><span class="stat-label">' + escapeHTML(stat.label) + "</span></div>";
      }).join("");
    }

    var featured = $("[data-featured-products]");
    if (featured) {
      featured.innerHTML = data.products.slice(0, 3).map(function (product) {
        return renderProductCard(product, true);
      }).join("");
    }

    var previews = $("[data-home-downloads]");
    if (previews) {
      var selected = data.downloads.slice().sort(function (a, b) { return Number(b.sizeBytes) - Number(a.sizeBytes); }).slice(0, 3);
      previews.innerHTML = selected.map(function (file) {
        return '<a class="preview-file" href="file.html?id=' + encodeURIComponent(file.id) + '"><img src="' + safeImage(file.image) + '" alt="" width="66" height="50" loading="lazy"><span><strong>' + escapeHTML(file.name) + '</strong><small>' + escapeHTML((downloadCategory(file.categoryId) || {}).name || "Soubor") + '</small></span><span class="preview-size">' + escapeHTML(file.sizeLabel) + "</span></a>";
      }).join("");
    }
  }

  function initMarket() {
    var categoriesTarget = $("[data-product-categories]");
    var filtersTarget = $("[data-product-filters]");
    var productsTarget = $("[data-market-products]");
    if (!categoriesTarget || !filtersTarget || !productsTarget) return;

    var requested = new URLSearchParams(window.location.search).get("category");
    var activeCategory = data.productCategories.some(function (category) { return category.id === requested; }) ? requested : "";

    function renderCategories() {
      categoriesTarget.innerHTML = data.productCategories.map(function (category) {
        var count = data.products.filter(function (product) { return product.categoryId === category.id; }).length;
        return (
          '<button class="category-card reveal' + (activeCategory === category.id ? " is-active" : "") + '" type="button" data-product-category="' + escapeHTML(category.id) + '">' +
            '<span class="category-icon">' + icon(category.icon) + "</span>" +
            "<h3>" + escapeHTML(category.name) + "</h3>" +
            "<p>" + escapeHTML(category.description) + "</p>" +
            '<span class="category-meta"><span>' + count + (count === 1 ? " produkt" : count >= 2 && count <= 4 ? " produkty" : " produktů") + '</span><span aria-hidden="true">→</span></span>' +
          "</button>"
        );
      }).join("");
    }

    function renderFilters() {
      filtersTarget.innerHTML =
        '<button class="filter-chip' + (!activeCategory ? " is-active" : "") + '" type="button" data-product-filter="">Všechny</button>' +
        data.productCategories.map(function (category) {
          return '<button class="filter-chip' + (activeCategory === category.id ? " is-active" : "") + '" type="button" data-product-filter="' + escapeHTML(category.id) + '">' + escapeHTML(category.name) + "</button>";
        }).join("");
    }

    function renderProducts() {
      var products = activeCategory ? data.products.filter(function (product) { return product.categoryId === activeCategory; }) : data.products.slice();
      var active = productCategory(activeCategory);
      setText("[data-market-title]", active ? active.name : "Všechny produkty");
      setText("[data-product-count]", products.length + (products.length === 1 ? " produkt" : products.length >= 2 && products.length <= 4 ? " produkty" : " produktů"));
      productsTarget.innerHTML = products.map(function (product) { return renderProductCard(product, true); }).join("");
      productsTarget.hidden = products.length === 0;
      var empty = $("[data-market-empty]");
      if (empty) empty.hidden = products.length !== 0;
      setupReveal();
    }

    function setCategory(categoryId, scroll) {
      activeCategory = data.productCategories.some(function (category) { return category.id === categoryId; }) ? categoryId : "";
      var url = new URL(window.location.href);
      if (activeCategory) url.searchParams.set("category", activeCategory);
      else url.searchParams.delete("category");
      window.history.replaceState({}, "", url.pathname + url.search);
      renderCategories();
      renderFilters();
      renderProducts();
      setupReveal();
      if (scroll) $("#products").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    document.addEventListener("click", function (event) {
      var categoryButton = event.target.closest("[data-product-category]");
      var filterButton = event.target.closest("[data-product-filter]");
      var clearButton = event.target.closest("[data-clear-product-filter]");
      if (categoryButton) setCategory(categoryButton.dataset.productCategory, true);
      if (filterButton) setCategory(filterButton.dataset.productFilter, false);
      if (clearButton) setCategory("", clearButton.closest(".empty-state") != null);
    });

    renderCategories();
    renderFilters();
    renderProducts();
  }

  function initProduct() {
    var target = $("[data-product-detail]");
    if (!target) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var product = data.products.find(function (item) { return item.id === id; });
    if (!product) {
      renderNotFound(target, "product");
      return;
    }
    var category = productCategory(product.categoryId);
    document.title = product.name + " — SteamPoint";
    updateMetaDescription(product.shortDescription);

    var features = (product.features || []).map(function (feature) {
      return "<li>" + escapeHTML(feature) + "</li>";
    }).join("");
    var info = Object.entries(product.info || {}).map(function (entry) {
      return '<div class="info-row"><dt>' + escapeHTML(entry[0]) + "</dt><dd>" + escapeHTML(entry[1]) + "</dd></div>";
    }).join("");

    target.innerHTML =
      '<a class="back-link" href="market.html' + (category ? "?category=" + encodeURIComponent(category.id) : "") + '"><span aria-hidden="true">←</span> Zpět do Marketu</a>' +
      '<div class="detail-grid">' +
        '<div class="detail-image-wrap reveal"><img class="detail-image" src="' + safeImage(product.image) + '" alt="' + escapeHTML(product.name) + '" width="800" height="540"><div class="detail-image-caption"><span>Digitální produkt • Okamžitý přístup</span>' + (product.badge ? '<span class="detail-badge">' + escapeHTML(product.badge) + "</span>" : "") + "</div></div>" +
        '<div class="detail-copy reveal">' +
          '<p class="eyebrow">' + escapeHTML(category ? category.name : "Digitální produkt") + "</p>" +
          "<h1>" + escapeHTML(product.name) + "</h1>" +
          '<p class="detail-lead">' + escapeHTML(product.description) + "</p>" +
          '<div class="detail-price-row"><div><span class="detail-price-label">Cena produktu</span><span class="detail-price">' + formatPrice(product.price) + '</span></div><button class="button button-primary" type="button" data-add-to-cart="' + escapeHTML(product.id) + '">' + icon("bag") + " Přidat do košíku</button></div>" +
          (features ? '<div class="detail-block"><h2>Co balíček obsahuje</h2><ul class="feature-list">' + features + "</ul></div>" : "") +
          (info ? '<div class="detail-block"><h2>Informace o produktu</h2><dl class="info-table">' + info + "</dl></div>" : "") +
          '<p class="detail-trust">Po připojení platební brány lze produkt doručit automaticky.</p>' +
        "</div>" +
      "</div>";
  }

  function initDownloads() {
    var listTarget = $("[data-download-list]");
    var filtersTarget = $("[data-download-filters]");
    var searchInput = $("[data-download-search]");
    var sortSelect = $("[data-download-sort]");
    if (!listTarget || !filtersTarget || !searchInput || !sortSelect) return;

    var requested = new URLSearchParams(window.location.search).get("category");
    var state = {
      category: data.downloadCategories.some(function (category) { return category.id === requested; }) ? requested : "",
      search: "",
      sort: "newest"
    };

    function renderFilters() {
      filtersTarget.innerHTML =
        '<button class="filter-chip' + (!state.category ? " is-active" : "") + '" type="button" data-download-category="">Všechny soubory</button>' +
        data.downloadCategories.map(function (category) {
          var count = data.downloads.filter(function (file) { return file.categoryId === category.id; }).length;
          return '<button class="filter-chip' + (state.category === category.id ? " is-active" : "") + '" type="button" data-download-category="' + escapeHTML(category.id) + '">' + escapeHTML(category.name) + " (" + count + ")</button>";
        }).join("");
    }

    function filteredFiles() {
      var search = normalizeText(state.search);
      var files = data.downloads.filter(function (file) {
        var category = downloadCategory(file.categoryId);
        var matchesCategory = !state.category || file.categoryId === state.category;
        var haystack = normalizeText([file.name, file.shortDescription, file.description, category ? category.name : ""].join(" "));
        return matchesCategory && (!search || haystack.indexOf(search) !== -1);
      });

      files.sort(function (a, b) {
        if (state.sort === "name") return String(a.name).localeCompare(String(b.name), "cs");
        if (state.sort === "size-asc") return Number(a.sizeBytes) - Number(b.sizeBytes);
        if (state.sort === "size-desc") return Number(b.sizeBytes) - Number(a.sizeBytes);
        if (state.sort === "popular") return Number(b.downloadCount) - Number(a.downloadCount);
        return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
      });
      return files;
    }

    function updateUrl() {
      var url = new URL(window.location.href);
      if (state.category) url.searchParams.set("category", state.category);
      else url.searchParams.delete("category");
      window.history.replaceState({}, "", url.pathname + url.search);
    }

    function renderList() {
      var files = filteredFiles();
      listTarget.innerHTML = files.map(renderDownloadCard).join("");
      listTarget.hidden = files.length === 0;
      var empty = $("[data-download-empty]");
      if (empty) empty.hidden = files.length !== 0;
      setText("[data-download-count]", files.length + (files.length === 1 ? " nalezený soubor" : files.length >= 2 && files.length <= 4 ? " nalezené soubory" : " nalezených souborů"));
      var clearButtons = $$("[data-clear-download-filters]");
      clearButtons.forEach(function (button) {
        if (button.classList.contains("clear-filters")) button.hidden = !state.category && !state.search;
      });
      setupReveal();
    }

    filtersTarget.addEventListener("click", function (event) {
      var button = event.target.closest("[data-download-category]");
      if (!button) return;
      state.category = button.dataset.downloadCategory || "";
      updateUrl();
      renderFilters();
      renderList();
    });

    searchInput.addEventListener("input", function () {
      state.search = searchInput.value.trim();
      renderList();
    });

    sortSelect.addEventListener("change", function () {
      state.sort = sortSelect.value;
      renderList();
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest("[data-clear-download-filters]")) return;
      state.category = "";
      state.search = "";
      searchInput.value = "";
      updateUrl();
      renderFilters();
      renderList();
      searchInput.focus();
    });

    renderFilters();
    renderList();
  }

  function initFile() {
    var target = $("[data-file-detail]");
    if (!target) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var file = data.downloads.find(function (item) { return item.id === id; });
    if (!file) {
      renderNotFound(target, "file");
      return;
    }
    var category = downloadCategory(file.categoryId);
    var url = safeExternalUrl(file.downloadUrl);
    document.title = file.name + " — SteamPoint";
    updateMetaDescription(file.shortDescription);
    var contents = (file.contents || []).map(function (item) { return "<li>" + escapeHTML(item) + "</li>"; }).join("");
    var downloadButton = url
      ? '<a class="button button-primary" href="' + escapeHTML(url) + '" target="_blank" rel="noopener noreferrer">Stáhnout soubor <span aria-hidden="true">↗</span></a>'
      : '<span class="button button-primary is-disabled" aria-disabled="true">Odkaz není nastaven</span>';

    target.innerHTML =
      '<a class="back-link" href="downloads.html' + (category ? "?category=" + encodeURIComponent(category.id) : "") + '"><span aria-hidden="true">←</span> Zpět na Downloads</a>' +
      '<div class="detail-grid">' +
        '<div class="detail-image-wrap reveal"><img class="detail-image" src="' + safeImage(file.image) + '" alt="' + escapeHTML(file.name) + '" width="800" height="540"><div class="detail-image-caption"><span>Externě uložený soubor</span><span class="detail-badge">' + escapeHTML(file.fileType || "ZIP") + "</span></div></div>" +
        '<div class="detail-copy reveal">' +
          '<div class="file-detail-meta"><span class="meta-pill primary">' + escapeHTML(file.sizeLabel) + '</span><span class="meta-pill">' + escapeHTML(category ? category.name : "Ostatní") + '</span><span class="meta-pill">↓ ' + formatNumber(file.downloadCount) + " stažení</span></div>" +
          "<h1>" + escapeHTML(file.name) + "</h1>" +
          '<p class="detail-lead">' + escapeHTML(file.description) + "</p>" +
          '<div class="detail-price-row"><div><span class="detail-price-label">Velikost archivu</span><span class="detail-price">' + escapeHTML(file.sizeLabel) + "</span></div>" + downloadButton + "</div>" +
          (contents ? '<div class="detail-block"><h2>Obsah balíčku</h2><ul class="feature-list">' + contents + "</ul></div>" : "") +
          '<div class="detail-block"><h2>Informace o souboru</h2><dl class="info-table"><div class="info-row"><dt>Formát</dt><dd>' + escapeHTML(file.fileType || "ZIP") + '</dd></div><div class="info-row"><dt>Kategorie</dt><dd>' + escapeHTML(category ? category.name : "Ostatní") + '</dd></div><div class="info-row"><dt>Přidáno</dt><dd>' + escapeHTML(formatDate(file.addedAt)) + '</dd></div><div class="info-row"><dt>Umístění</dt><dd>Externí HTTPS úložiště</dd></div></dl></div>' +
          '<p class="external-note">Velké soubory nejsou součástí webového hostingu. Tlačítko otevře externí odkaz nastavený v centrální konfiguraci.</p>' +
        "</div>" +
      "</div>";
  }

  function cartDetails() {
    return readCart().map(function (item) {
      var product = data.products.find(function (entry) { return entry.id === item.productId; });
      return product ? { product: product, quantity: item.quantity } : null;
    }).filter(Boolean);
  }

  function initCart() {
    var target = $("[data-cart-page]");
    if (!target) return;

    function render() {
      var items = cartDetails();
      if (!items.length) {
        target.innerHTML =
          '<div class="empty-state cart-empty"><span class="empty-icon">' + icon("cart") + '</span><h2>Košík je zatím prázdný</h2><p>Prozkoumej nabídku a přidej produkt, který se ti hodí.</p><a class="button button-primary" href="market.html">Přejít do Marketu</a></div>';
        return;
      }

      var subtotal = items.reduce(function (total, item) {
        return total + Number(item.product.price) * item.quantity;
      }, 0);

      var rows = items.map(function (item) {
        var product = item.product;
        var category = productCategory(product.categoryId);
        return (
          '<article class="cart-item">' +
            '<a href="product.html?id=' + encodeURIComponent(product.id) + '"><img class="cart-item-image" src="' + safeImage(product.image) + '" alt="' + escapeHTML(product.name) + '" width="130" height="88"></a>' +
            '<div class="cart-item-info"><span class="cart-item-category">' + escapeHTML(category ? category.name : "Produkt") + '</span><h3><a href="product.html?id=' + encodeURIComponent(product.id) + '">' + escapeHTML(product.name) + '</a></h3><p class="cart-unit-price">' + formatPrice(product.price) + " / kus</p></div>" +
            '<div class="cart-item-actions"><div class="quantity-control"><button type="button" data-cart-decrease="' + escapeHTML(product.id) + '" aria-label="Snížit množství ' + escapeHTML(product.name) + '">−</button><input type="number" min="1" max="99" step="1" inputmode="numeric" value="' + item.quantity + '" data-cart-quantity="' + escapeHTML(product.id) + '" aria-label="Množství ' + escapeHTML(product.name) + '"><button type="button" data-cart-increase="' + escapeHTML(product.id) + '" aria-label="Zvýšit množství ' + escapeHTML(product.name) + '">+</button></div><button class="remove-item" type="button" data-cart-remove="' + escapeHTML(product.id) + '">Odstranit</button><span class="cart-line-price">' + formatPrice(Number(product.price) * item.quantity) + "</span></div>" +
          "</article>"
        );
      }).join("");

      target.innerHTML =
        '<div class="cart-layout"><div class="cart-list">' + rows + '</div><aside class="cart-summary"><h2>Souhrn objednávky</h2><div class="summary-row"><span>Produkty (' + cartCount() + ' ks)</span><strong>' + formatPrice(subtotal) + '</strong></div><div class="summary-row"><span>Digitální doručení</span><strong>Zdarma</strong></div><div class="summary-row summary-total"><span>Celkem</span><strong>' + formatPrice(subtotal) + '</strong></div><a class="button button-primary button-full" href="checkout.html">Pokračovat k objednávce <span aria-hidden="true">→</span></a><p class="summary-note">Toto je ukázkový checkout bez aktivní platby.</p></aside></div>';
    }

    target.addEventListener("click", function (event) {
      var increase = event.target.closest("[data-cart-increase]");
      var decrease = event.target.closest("[data-cart-decrease]");
      var remove = event.target.closest("[data-cart-remove]");
      if (increase) {
        var incItem = readCart().find(function (item) { return item.productId === increase.dataset.cartIncrease; });
        if (incItem) setCartQuantity(incItem.productId, incItem.quantity + 1);
        render();
      }
      if (decrease) {
        var decItem = readCart().find(function (item) { return item.productId === decrease.dataset.cartDecrease; });
        if (decItem) setCartQuantity(decItem.productId, Math.max(1, decItem.quantity - 1));
        render();
      }
      if (remove) {
        removeFromCart(remove.dataset.cartRemove);
        render();
      }
    });

    target.addEventListener("change", function (event) {
      var input = event.target.closest("[data-cart-quantity]");
      if (!input) return;
      var quantity = Math.floor(Number(input.value));
      if (!Number.isFinite(quantity) || quantity < 1) quantity = 1;
      setCartQuantity(input.dataset.cartQuantity, quantity);
      render();
    });

    render();
    window.addEventListener("steampoint-cart-changed", render);
  }

  function initCheckout() {
    var target = $("[data-checkout-page]");
    if (!target) return;
    var items = cartDetails();
    if (!items.length) {
      target.innerHTML =
        '<div class="empty-state cart-empty"><span class="empty-icon">' + icon("cart") + '</span><h2>Nemáš co objednat</h2><p>Nejdřív přidej alespoň jeden produkt do košíku.</p><a class="button button-primary" href="market.html">Vybrat produkty</a></div>';
      return;
    }
    var total = items.reduce(function (sum, item) { return sum + Number(item.product.price) * item.quantity; }, 0);
    var summaryItems = items.map(function (item) {
      return '<div class="checkout-summary-item"><img src="' + safeImage(item.product.image) + '" alt="" width="52" height="40"><span><strong>' + escapeHTML(item.product.name) + "</strong><small>" + item.quantity + ' ks × ' + formatPrice(item.product.price) + '</small></span><span>' + formatPrice(Number(item.product.price) * item.quantity) + "</span></div>";
    }).join("");

    target.innerHTML =
      '<div class="checkout-layout">' +
        '<form class="checkout-card" data-checkout-form><h2>Kontaktní údaje</h2><p class="checkout-intro">Vyplň údaje pro ukázkové dokončení objednávky.</p><div class="demo-notice"><span>ⓘ</span><span><strong>Demo režim:</strong> formulář nic neodesílá a neprovádí platbu. Je připravený jako základ pro budoucí napojení backendu.</span></div><div class="form-grid">' +
          '<div class="form-field"><label for="checkout-name">Jméno a příjmení</label><input id="checkout-name" name="name" type="text" autocomplete="name" required placeholder="Jan Novák"></div>' +
          '<div class="form-field"><label for="checkout-email">E-mail</label><input id="checkout-email" name="email" type="email" autocomplete="email" required placeholder="jan@example.cz"></div>' +
          '<div class="form-field full"><label for="checkout-note">Poznámka (volitelná)</label><textarea id="checkout-note" name="note" placeholder="Zde můžeš doplnit poznámku…"></textarea></div>' +
          '<label class="checkbox-field"><input type="checkbox" required><span>Beru na vědomí, že jde o demonstrační objednávku bez skutečné platby a doručení.</span></label>' +
          '<div class="form-field full"><button class="button button-primary button-full" type="submit">Dokončit demo objednávku</button></div>' +
        "</div></form>" +
        '<aside class="cart-summary"><h2>Tvoje objednávka</h2><div class="checkout-summary-list">' + summaryItems + '</div><div class="summary-row summary-total"><span>Celkem</span><strong>' + formatPrice(total) + '</strong></div><a class="text-link" href="cart.html"><span aria-hidden="true">←</span> Upravit košík</a></aside>' +
      "</div>";

    var form = $("[data-checkout-form]", target);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var orderCode = "SP-" + Date.now().toString(36).toUpperCase().slice(-7);
      writeCart([]);
      target.innerHTML =
        '<div class="checkout-success"><span class="success-icon">✓</span><p class="eyebrow" style="justify-content:center">Demo dokončeno</p><h2>Objednávka je připravená.</h2><p>Ukázkový proces proběhl správně a košík byl vyprázdněn. Pro reálný prodej je potřeba připojit platební bránu a doručovací backend.</p><span class="order-code">' + orderCode + '</span><div><a class="button button-primary" href="market.html">Pokračovat v Marketu</a></div></div>';
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  renderHeader();
  renderFooter();
  connectDiscordLinks();
  updateCartCount(false);

  if (page === "home") initHome();
  if (page === "market") initMarket();
  if (page === "product") initProduct();
  if (page === "downloads") initDownloads();
  if (page === "file") initFile();
  if (page === "cart") initCart();
  if (page === "checkout") initCheckout();

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-add-to-cart]");
    if (!button) return;
    event.preventDefault();
    addToCart(button.dataset.addToCart, 1);
  });

  document.addEventListener("error", function (event) {
    var image = event.target;
    if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = "assets/images/logo-mark.svg";
    image.classList.add("image-fallback");
  }, true);

  window.addEventListener("storage", function (event) {
    if (event.key !== CART_KEY) return;
    memoryCart = [];
    updateCartCount(false);
    window.dispatchEvent(new CustomEvent("steampoint-cart-changed"));
  });

  requestAnimationFrame(setupReveal);
})();
