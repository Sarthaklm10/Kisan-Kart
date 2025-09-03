function initializeBanner() {
  const banner = document.querySelector(".banner");
  if (!banner) return;

  const images = [
    "/images/banner1.png",
    "/images/banner2.png",
    "/images/banner3.png",
  ];

  let index = 0;
  let intervalId;
  let isTransitioning = false;

  // Preload images for better performance
  function preloadImages() {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }

  // Initialize banner with proper error handling
  function initializeBannerImage() {
    if (images[index]) {
      banner.style.backgroundImage = `url(${images[index]})`;
      banner.style.backgroundSize = "cover";
      banner.style.backgroundPosition = "center";
      banner.style.backgroundRepeat = "no-repeat";
    }
  }

  function changeslide(direction) {
    if (isTransitioning) return;

    isTransitioning = true;
    clearInterval(intervalId);

    // Add fade effect
    banner.style.opacity = "0.7";
    banner.style.transition = "opacity 0.3s ease-in-out";

    setTimeout(() => {
      if (direction === "next") {
        index = (index + 1) % images.length;
      } else {
        index = (index - 1 + images.length) % images.length;
      }

      banner.style.backgroundImage = `url(${images[index]})`;
      banner.style.opacity = "1";

      setTimeout(() => {
        isTransitioning = false;
        // Restart auto-slide after manual interaction
        intervalId = setInterval(changeslideauto, 5000);
      }, 300);
    }, 300);
  }

  const nextslide = document.getElementById("next_banner");
  const prevslide = document.getElementById("previous_banner");

  if (nextslide && prevslide) {
    nextslide.addEventListener("click", function () {
      changeslide("next");
    });
    prevslide.addEventListener("click", function () {
      changeslide("prev");
    });
  }

  function changeslideauto() {
    if (isTransitioning) return;

    isTransitioning = true;
    banner.style.opacity = "0.8";
    banner.style.transition = "opacity 0.5s ease-in-out";

    setTimeout(() => {
      index = (index + 1) % images.length;
      banner.style.backgroundImage = `url(${images[index]})`;
      banner.style.opacity = "1";

      setTimeout(() => {
        isTransitioning = false;
      }, 500);
    }, 250);
  }

  // Initialize
  preloadImages();
  initializeBannerImage();

  // Start auto-slide
  intervalId = setInterval(changeslideauto, 5000);

  // Pause auto-slide when user hovers over banner
  banner.addEventListener("mouseenter", () => {
    clearInterval(intervalId);
  });

  banner.addEventListener("mouseleave", () => {
    if (!isTransitioning) {
      intervalId = setInterval(changeslideauto, 5000);
    }
  });
}

// Initialize banner when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeBanner);
} else {
  initializeBanner();
}
//---------------------------------------------------------
// Simple Product carousel functionality - moves exactly one item at a time
function initializeProductCarousel() {
  const itemLists = document.querySelectorAll(".item-list");

  itemLists.forEach((itemList) => {
    const nextBtn = itemList.querySelector("#next_product");
    const prevBtn = itemList.querySelector("#previous_product");
    const products = itemList.querySelectorAll(".seedbox");

    if (!nextBtn || !prevBtn || products.length === 0) return;

    // Initialize counter
    itemList.counter = 0;

    function updateCarousel() {
      // Simple logic: move exactly one product width at a time
      const productElement = products[0];
      const productStyle = getComputedStyle(productElement);
      const productWidth =
        productElement.offsetWidth +
        parseInt(productStyle.marginRight || 0) +
        parseInt(productStyle.marginLeft || 0);

      // Update product positions using simple pixel-based transform
      products.forEach((element) => {
        element.style.transform = `translateX(-${itemList.counter * productWidth}px)`;
        element.style.transition = "transform 0.4s ease";
      });

      // Update button visibility
      if (itemList.counter === 0) {
        prevBtn.style.display = "none";
      } else {
        prevBtn.style.display = "block";
      }

      // Hide next button when we've reached the last few products
      const containerWidth = itemList.offsetWidth;
      const maxVisibleProducts = Math.floor(containerWidth / productWidth);
      const maxScroll = Math.max(0, products.length - maxVisibleProducts);

      if (itemList.counter >= maxScroll) {
        nextBtn.style.display = "none";
      } else {
        nextBtn.style.display = "block";
      }
    }

    // Initialize carousel
    updateCarousel();

    // Next button functionality - move exactly one product
    nextBtn.addEventListener("click", function () {
      const productElement = products[0];
      const productStyle = getComputedStyle(productElement);
      const productWidth =
        productElement.offsetWidth +
        parseInt(productStyle.marginRight || 0) +
        parseInt(productStyle.marginLeft || 0);
      const containerWidth = itemList.offsetWidth;
      const maxVisibleProducts = Math.floor(containerWidth / productWidth);
      const maxScroll = Math.max(0, products.length - maxVisibleProducts);

      if (itemList.counter < maxScroll) {
        itemList.counter++;
        updateCarousel();
      }
    });

    // Previous button functionality - move exactly one product
    prevBtn.addEventListener("click", function () {
      if (itemList.counter > 0) {
        itemList.counter--;
        updateCarousel();
      }
    });

    // Handle window resize
    window.addEventListener("resize", () => {
      // Reset counter to prevent issues after resize
      itemList.counter = Math.min(itemList.counter, products.length - 1);
      updateCarousel();
    });
  });
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeProductCarousel);
} else {
  initializeProductCarousel();
}
