let galleryData = {
  artworks: [],
  performances: [],
  backstage: [],
};

const categoryButtons = document.querySelectorAll(".gallery-category-button");

const explorer = document.getElementById("galleryExplorer");
const thumbnails = document.getElementById("galleryThumbnails");

const selectedImage = document.getElementById("selectedGalleryImage");

const prevButton = document.getElementById("galleryPrev");
const nextButton = document.getElementById("galleryNext");

let currentCategory = "artworks";
let currentIndex = 0;
const lightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("galleryLightboxImage");

const lightboxClose = document.getElementById("galleryLightboxClose");
const lightboxPrev = document.getElementById("galleryLightboxPrev");
const lightboxNext = document.getElementById("galleryLightboxNext");

function openLightbox() {
  if (!selectedImage.src) return;

  lightboxImage.src = selectedImage.src;
  lightboxImage.alt = selectedImage.alt;

  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function changeLightboxImage(direction) {
  const images = galleryData[currentCategory];

  if (!images.length) return;

  const newIndex = (currentIndex + direction + images.length) % images.length;

  renderImage(newIndex);

  lightboxImage.src = selectedImage.src;
  lightboxImage.alt = selectedImage.alt;
}

selectedImage.addEventListener("click", openLightbox);

selectedImage.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openLightbox();
  }
});

lightboxClose.addEventListener("click", closeLightbox);

lightboxPrev.addEventListener("click", () => {
  changeLightboxImage(-1);
});

lightboxNext.addEventListener("click", () => {
  changeLightboxImage(1);
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") changeLightboxImage(-1);
  if (event.key === "ArrowLeft") changeLightboxImage(1);
});
async function loadGalleryData() {
  try {
    const response = await fetch("../assets/data/gallery.json");

    if (!response.ok) {
      throw new Error("خطا در دریافت فایل gallery.json");
    }

    galleryData = await response.json();
  } catch (error) {
    console.error("Gallery data error:", error);
    explorer.hidden = true;

    alert("اطلاعات گالری بارگذاری نشد. مسیر فایل gallery.json را بررسی کن.");
  }
}

function renderImage(index) {
  const images = galleryData[currentCategory];

  if (!images || !images[index]) return;

  currentIndex = index;

  const image = images[index];

  selectedImage.loading = "eager";
  selectedImage.fetchPriority = "high";
  selectedImage.decoding = "async";

  selectedImage.src = image.image;
  selectedImage.alt = "تصویر گالری";

  thumbnails.querySelectorAll(".gallery-thumbnail").forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });

  const activeThumbnail = thumbnails.querySelector(".gallery-thumbnail.active");

  activeThumbnail?.scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "center",
  });
}

function renderCategory(category) {
  currentCategory = category;
  currentIndex = 0;

  const images = galleryData[category];

  if (!images || images.length === 0) {
    explorer.hidden = true;
    return;
  }

  explorer.hidden = false;
  thumbnails.innerHTML = "";

  categoryButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  images.forEach((image, index) => {
    const button = document.createElement("button");

    button.className = "gallery-thumbnail";
    button.type = "button";

    const thumbnailImage = document.createElement("img");

    thumbnailImage.src = image.image;
    thumbnailImage.alt = "تصویر گالری";
    thumbnailImage.loading = "lazy";

    button.appendChild(thumbnailImage);

    button.addEventListener("click", () => {
      renderImage(index);
    });

    thumbnails.appendChild(button);
  });

  renderImage(0);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderCategory(button.dataset.category);
  });
});

prevButton.addEventListener("click", () => {
  const images = galleryData[currentCategory];

  if (!images.length) return;

  const previousIndex = (currentIndex - 1 + images.length) % images.length;

  renderImage(previousIndex);
});

nextButton.addEventListener("click", () => {
  const images = galleryData[currentCategory];

  if (!images.length) return;

  const nextIndex = (currentIndex + 1) % images.length;

  renderImage(nextIndex);
});

loadGalleryData();
