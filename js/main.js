const products = [
  {
    id: "rec43w3ipXvP28vog",
    title: "high-back bench",
    company: "ikea",
    image: "https://www.course-api.com/images/store/product-1.jpeg",
    price: 9.99,
  },
  {
    id: "rec4f2RIftFCb7aHh",
    title: "albany table",
    company: "marcos",
    image: "https://www.course-api.com/images/store/product-2.jpeg",
    price: 79.99,
  },
  {
    id: "rec8kkCmSiMkbkiko",
    title: "accent chair",
    company: "caressa",
    image: "https://www.course-api.com/images/store/product-3.jpeg",
    price: 25.99,
  },
  {
    id: "recBohCqQsot4Q4II",
    title: "wooden table",
    company: "caressa",
    image: "https://www.course-api.com/images/store/product-4.jpeg",

    price: 45.99,
  },
  {
    id: "recDG1JRZnbpRHpoy",
    title: "dining table",
    company: "caressa",
    image: "https://www.course-api.com/images/store/product-5.jpeg",

    price: 6.99,
  },
  {
    id: "recNWGyP7kjFhSqw3",
    title: "sofa set",
    company: "liddy",
    image: "https://www.course-api.com/images/store/product-6.jpeg",
    price: 69.99,
  },
  {
    id: "recZEougL5bbY4AEx",
    title: "modern bookshelf",
    company: "marcos",
    image: "https://www.course-api.com/images/store/product-7.jpeg",
    price: 8.99,
  },
  {
    id: "recjMK1jgTb2ld7sv",
    title: "emperor bed",
    company: "liddy",
    image: "https://www.course-api.com/images/store/product-8.jpeg",
    price: 21.99,
  },
  {
    id: "recmg2a1ctaEJNZhu",
    title: "utopia sofa",
    company: "marcos",
    image: "https://www.course-api.com/images/store/product-9.jpeg",
    price: 39.95,
  },
  {
    id: "recvKMNR3YFw0bEt3",
    title: "entertainment center",
    company: "liddy",
    image: "https://www.course-api.com/images/store/product-10.jpeg",
    price: 29.98,
  },
  {
    id: "recxaXFy5IW539sgM",
    title: "albany sectional",
    company: "ikea",
    image: "https://www.course-api.com/images/store/product-11.jpeg",
    price: 10.99,
  },
  {
    id: "recyqtRglGNGtO4Q5",
    title: "leather sofa",
    company: "liddy",
    image: "https://www.course-api.com/images/store/product-12.jpeg",
    price: 9.99,
  },
];
const productContainer = document.querySelector(".products-container");

const handleSearch = (value) => {
  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(value.toLowerCase())
  );

  if (filtered.length === 0) {
    productContainer.innerHTML = `<p class="error-message">Sorry, no products matched your search</p>`;
  } else {
    displayProducts(filtered);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".input-form");
  const input = document.querySelector(".search-input");
  displayProducts(products);

  input.addEventListener("input", (e) => {
    handleSearch(e.target.value);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleSearch(input.value);
    input.value = "";
  });

  const companies = document.querySelectorAll(".company-btn");
  companies.forEach((company) => {
    company.addEventListener("click", (e) => {
      if (e.target.textContent === "all") {
        displayProducts(products);
        return;
      }
      const filtered = products.filter(
        (product) => product.company === e.target.textContent
      );
      displayProducts(filtered);
    })
  })
});

const displayProducts = (products) => {
  let html = "";
  products.forEach((product) => {
    html += `
        <article class="product">
          <img src="${product.image}" alt="${product.title}" class="product-img" />
          <div class="product-info">
            <h5 class="product-name">${product.title}</h5>
            <span class="product-price">$${product.price}</span>
          </div>
        </article>
      `;
  });
  productContainer.innerHTML = html;
};
