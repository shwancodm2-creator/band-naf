let videosData = {
  teasers: [],
  videoArts: [],
};

const categoryButtons = document.querySelectorAll(".video-category-button");

const explorer = document.getElementById("videoExplorer");
const thumbnails = document.getElementById("videoThumbnails");

const selectedVideo = document.getElementById("selectedVideo");

const prevButton = document.getElementById("videoPrev");
const nextButton = document.getElementById("videoNext");

let currentCategory = "teasers";
let currentIndex = 0;

async function loadVideosData() {
  try {
    const response = await fetch("../assets/data/videos.json");

    if (!response.ok) {
      throw new Error("خطا در دریافت فایل videos.json");
    }

    videosData = await response.json();

    renderCategory("teasers");
  } catch (error) {
    console.error("Videos data error:", error);

    explorer.hidden = true;

    alert("اطلاعات ویدیوها بارگذاری نشد. مسیر فایل videos.json را بررسی کن.");
  }
}

function renderVideo(index) {
  const videos = videosData[currentCategory];

  if (!videos || !videos[index]) return;

  currentIndex = index;

  const video = videos[index];

  selectedVideo.pause();
  selectedVideo.src = video.video;
  selectedVideo.poster = video.thumbnail;
  selectedVideo.load();

  thumbnails.querySelectorAll(".video-thumbnail").forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });

  const activeThumbnail = thumbnails.querySelector(".video-thumbnail.active");

  activeThumbnail?.scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "center",
  });
}

function renderCategory(category) {
  currentCategory = category;
  currentIndex = 0;

  const videos = videosData[category];

  if (!videos || videos.length === 0) {
    explorer.hidden = true;
    return;
  }

  explorer.hidden = false;
  thumbnails.innerHTML = "";

  categoryButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  videos.forEach((video, index) => {
    const button = document.createElement("button");

    button.className = "video-thumbnail";
    button.type = "button";

    const thumbnailImage = document.createElement("img");

    thumbnailImage.src = video.thumbnail;
    thumbnailImage.alt = video.title || "تصویر بندانگشتی ویدیو";
    thumbnailImage.loading = "lazy";

    button.appendChild(thumbnailImage);

    button.addEventListener("click", () => {
      renderVideo(index);
    });

    thumbnails.appendChild(button);
  });

  renderVideo(0);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderCategory(button.dataset.category);
  });
});

prevButton.addEventListener("click", () => {
  const videos = videosData[currentCategory];

  if (!videos.length) return;

  const previousIndex = (currentIndex - 1 + videos.length) % videos.length;

  renderVideo(previousIndex);
});

nextButton.addEventListener("click", () => {
  const videos = videosData[currentCategory];

  if (!videos.length) return;

  const nextIndex = (currentIndex + 1) % videos.length;

  renderVideo(nextIndex);
});

loadVideosData();
