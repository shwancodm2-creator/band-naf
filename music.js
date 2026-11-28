let musicData = {
  original: [],
  covers: [],
};

const categoryButtons = document.querySelectorAll(".music-category-button");

const explorer = document.getElementById("musicExplorer");
const musicList = document.getElementById("musicList");

const selectedAudio = document.getElementById("selectedAudio");
const selectedTitle = document.getElementById("selectedMusicTitle");
const selectedArtist = document.getElementById("selectedMusicArtist");
const categoryLabel = document.getElementById("musicCategoryLabel");

let currentCategory = "original";
let currentIndex = 0;

async function loadMusicData() {
  try {
    const response = await fetch("../assets/data/music.json");

    if (!response.ok) {
      throw new Error("خطا در دریافت فایل music.json");
    }

    musicData = await response.json();

    renderCategory("original");
  } catch (error) {
    console.error("Music data error:", error);

    explorer.hidden = true;

    alert("اطلاعات موسیقی‌ها بارگذاری نشد. مسیر فایل music.json را بررسی کن.");
  }
}

function renderMusic(index, autoplay = false) {
  const tracks = musicData[currentCategory];

  if (!tracks || !tracks[index]) return;

  currentIndex = index;

  const track = tracks[index];

  selectedTitle.textContent = track.title;
  selectedArtist.textContent = track.artist;

  selectedAudio.pause();
  selectedAudio.src = track.audio;
  selectedAudio.load();

  musicList.querySelectorAll(".music-list-item").forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });

  const activeItem = musicList.querySelector(".music-list-item.active");

  activeItem?.scrollIntoView({
    behavior: "smooth",
    block: "nearest",
  });

  if (autoplay) {
    selectedAudio.play().catch((error) => {
      console.warn("پخش خودکار انجام نشد:", error);
    });
  }
}

function renderCategory(category) {
  currentCategory = category;
  currentIndex = 0;

  const tracks = musicData[category];

  if (!tracks || tracks.length === 0) {
    selectedAudio.pause();
    selectedAudio.removeAttribute("src");
    selectedAudio.load();
    explorer.hidden = true;
    return;
  }

  explorer.hidden = false;
  musicList.innerHTML = "";

  categoryButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  categoryLabel.textContent =
    category === "original" ? "ORIGINAL MUSIC" : "COVER MUSIC";

  tracks.forEach((track, index) => {
    const item = document.createElement("button");

    item.className = "music-list-item";
    item.type = "button";

    const number = document.createElement("span");
    number.className = "music-track-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const info = document.createElement("span");
    info.className = "music-track-info";

    const title = document.createElement("strong");
    title.className = "music-track-title";
    title.textContent = track.title;

    const artist = document.createElement("small");
    artist.className = "music-track-artist";
    artist.textContent = track.artist;

    const icon = document.createElement("span");
    icon.className = "music-track-icon";
    icon.textContent = "♫";

    info.append(title, artist);
    item.append(number, info, icon);

    item.addEventListener("click", () => {
      renderMusic(index, true);
    });

    musicList.appendChild(item);
  });

  renderMusic(0);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderCategory(button.dataset.category);
  });
});

selectedAudio.addEventListener("ended", () => {
  const tracks = musicData[currentCategory];

  if (!tracks || tracks.length === 0) return;

  const nextIndex = (currentIndex + 1) % tracks.length;

  renderMusic(nextIndex, true);
});

loadMusicData();
