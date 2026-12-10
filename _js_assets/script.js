/* Title: W3Schools JavaScript HTML DOM
Link: https://www.w3schools.com/js/js_htmldom.asp
Note: Used as a reference for DOM manipulation, event handling, and dynamic content updates. */

/* ==========================================
   SWEET CRUMBS BAKERY - script.js
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const mapElement = document.getElementById("map");
  if (mapElement && typeof window.L !== "undefined") {
    const places = [
      ["Head Office, Durban North", -29.7968, 31.0261],
      ["Umhlanga Depot", -29.7266, 31.0847],
      ["Pinetown Depot", -29.818, 30.863],
    ];

    const map = window.L.map("map").setView([-29.78, 31.0], 11);
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    places.forEach(([name, lat, lng]) => {
      window.L.marker([lat, lng])
        .addTo(map)
        .bindPopup("<strong>" + name + "</strong>");
    });

    map.fitBounds(
      places.map(([_, lat, lng]) => [lat, lng]),
      { padding: [30, 30] },
    );
  }

  const PRODUCTS = [
    {
      name: "Birthday Cakes",
      category: "cakes",
      price: 650,
      image: "_images/birthday%20cakes.jpg",
      alt: "Birthday cakes",
      description:
        "Custom-made cakes for birthdays, complete with vibrant finishes and delicious layers.",
    },
    {
      name: "Celebration Cakes",
      category: "cakes",
      price: 750,
      image: "_images/celebration%20cakes.jpg",
      alt: "Celebration cakes",
      description:
        "Elegant cakes for milestones, graduations, baby showers and memorable family events.",
    },
    {
      name: "Wedding Cakes",
      category: "cakes",
      price: 1500,
      image: "_images/wedding%20cakes.webp",
      alt: "Wedding cakes",
      description:
        "Luxury tiered wedding cakes designed to match your special day beautifully.",
    },
    {
      name: "Cookies",
      category: "sweet-treats",
      price: 120,
      image: "_images/cookies.jpg",
      alt: "Cookies",
      description:
        "Soft, chewy cookies with rich chocolate and comforting homemade flavour.",
    },
    {
      name: "Cupcakes",
      category: "sweet-treats",
      price: 60,
      image: "_images/cupcakes.jpg",
      alt: "Cupcakes",
      description:
        "Beautifully frosted cupcakes in a range of flavours and colours for every occasion.",
    },
    {
      name: "Doughnuts",
      category: "sweet-treats",
      price: 45,
      image: "_images/doughnuts.jpg",
      alt: "Doughnuts",
      description:
        "Freshly glazed doughnuts that are soft, sweet and perfect for a quick treat.",
    },
    {
      name: "French Croissants",
      category: "pastries",
      price: 35,
      image: "_images/French-Croissants-on-a-plate.jpg",
      alt: "Croissants",
      description:
        "Golden, flaky croissants baked fresh daily with a buttery finish.",
    },
    {
      name: "Mini Danish Platter",
      category: "pastries",
      price: 180,
      image: "_images/mini-assorted-danish-platter.jpg",
      alt: "Mini assorted danish platter",
      description:
        "An assortment of sweet danishes for sharing, brunches and special gatherings.",
    },
    {
      name: "Puff Pastries",
      category: "pastries",
      price: 55,
      image: "_images/puff%20patries.png",
      alt: "Puff pastries",
      description:
        "Light and flaky pastries filled with savoury or sweet goodness.",
    },
  ];

  const productGrid = document.getElementById("products-grid");
  const toolbarSearch = document.getElementById("search");
  const toolbarCategory = document.getElementById("category");
  const toolbarSort = document.getElementById("sort");

  if (productGrid && toolbarSearch && toolbarCategory && toolbarSort) {
    const categoryOptions = [
      { value: "all", label: "All categories" },
      { value: "cakes", label: "Cakes" },
      { value: "pastries", label: "Pastries" },
      { value: "sweet-treats", label: "Sweet Treats" },
    ];

    const sortOptions = [
      { value: "name", label: "Name (A-Z)" },
      { value: "price-low", label: "Price: low to high" },
      { value: "price-high", label: "Price: high to low" },
    ];

    toolbarCategory.innerHTML = categoryOptions
      .map(
        (option) => `<option value="${option.value}">${option.label}</option>`,
      )
      .join("");
    toolbarSort.innerHTML = sortOptions
      .map(
        (option) => `<option value="${option.value}">${option.label}</option>`,
      )
      .join("");

    const formatPrice = (value) => {
      const number = Number(value);
      return Number.isInteger(number)
        ? "R" + number.toLocaleString("en-ZA")
        : "R" + value.toLocaleString("en-ZA");
    };

    const renderProducts = () => {
      const query = toolbarSearch.value.trim().toLowerCase();
      const category = toolbarCategory.value;
      const sort = toolbarSort.value;

      const filteredProducts = PRODUCTS.filter((product) => {
        const matchesCategory =
          category === "all" || product.category === category;
        const haystack =
          `${product.name} ${product.description} ${product.category}`.toLowerCase();
        const matchesQuery = !query || haystack.includes(query);
        return matchesCategory && matchesQuery;
      });

      filteredProducts.sort((a, b) => {
        if (sort === "price-low") return a.price - b.price;
        if (sort === "price-high") return b.price - a.price;
        return a.name.localeCompare(b.name);
      });

      productGrid.replaceChildren();

      filteredProducts.forEach((product) => {
        const article = document.createElement("article");
        article.className = "product-card";
        article.innerHTML = `
          <img class="product-img" src="${product.image}" alt="${product.alt}">
          <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-footer">
              <span class="price">From ${formatPrice(product.price)}</span>
            </div>
          </div>
        `;
        productGrid.appendChild(article);
      });

      const noResults = document.querySelector(".empty-results");
      if (noResults) noResults.remove();

      if (!filteredProducts.length) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-results";
        emptyMessage.textContent = "No bakery items match your search.";
        productGrid.appendChild(emptyMessage);
      }
    };

    toolbarSearch.addEventListener("input", renderProducts);
    toolbarCategory.addEventListener("change", renderProducts);
    toolbarSort.addEventListener("change", renderProducts);
    renderProducts();
  }

  const gallery_images = document.querySelectorAll(".product-img");
  if (gallery_images.length) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("aria-hidden", "true");

    const lightboxContent = document.createElement("div");
    lightboxContent.className = "lightbox-content";

    const lightboxImage = document.createElement("img");
    lightboxImage.alt = "Expanded product view";

    const closeButton = document.createElement("button");
    closeButton.className = "lightbox-close";
    closeButton.type = "button";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close lightbox");

    lightboxContent.appendChild(closeButton);
    lightboxContent.appendChild(lightboxImage);
    lightbox.appendChild(lightboxContent);
    document.body.appendChild(lightbox);

    const openLightbox = (src, alt) => {
      lightboxImage.src = src;
      lightboxImage.alt = alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    };

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      lightboxImage.src = "";
    };

    gallery_images.forEach((image) => {
      image.addEventListener("click", () => {
        openLightbox(image.src, image.alt);
      });
    });

    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  // Mobile Navigation Toggle
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const icon = hamburger.querySelector("i");
      if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  if (navLinks) {
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        if (navLinks.classList.contains("active")) {
          navLinks.classList.remove("active");
          const icon = hamburger.querySelector("i");
          if (icon) {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
          }
        }
      });
    });
  }

  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const customerName = document.getElementById("name").value.trim();
      const productSelect = document.getElementById("product").value;
      const quantity = document.getElementById("quantity").value;

      if (!customerName || !productSelect || !quantity) {
        alert("Please fill in all required fields to place your order.");
        return;
      }

      if (quantity < 1) {
        alert("Please enter a valid quantity.");
        return;
      }

      alert(
        `Thank you, ${customerName}! Your order for ${quantity} x ${productSelect} has been successfully submitted. We will contact you shortly.`,
      );
      orderForm.reset();
    });
  }

  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim() !== "") {
        alert(
          "Thank you for subscribing to Sweet Crumbs Bakery special offers and updates!",
        );
        newsletterForm.reset();
      } else {
        alert("Please enter a valid email address.");
      }
    });
  }
});
