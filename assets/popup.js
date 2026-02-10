document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("open-popup")) return;

  const card = e.target.closest(".product-card");
  const handle = card.dataset.handle;

  fetch(`/products/${handle}.js`)
    .then(res => res.json())
    .then(product => {
      console.log(product);
      // TODO:
      // 1. show popup
      // 2. render variants
      // 3. add to cart logic
    });
});
