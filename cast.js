let castData = {
  actors: [],
  crew: [],
};

const categoryButtons = document.querySelectorAll(".cast-category-button");
const explorer = document.getElementById("castExplorer");
const thumbnails = document.getElementById("castThumbnails");

const selectedImage = document.getElementById("selectedPersonImage");
const selectedName = document.getElementById("selectedPersonName");
const selectedRole = document.getElementById("selectedPersonRole");
const selectedDescription = document.getElementById(
  "selectedPersonDescription",
);
const categoryLabel = document.getElementById("castCategoryLabel");

const prevButton = document.getElementById("castPrev");
const nextButton = document.getElementById("castNext");

let currentCategory = "actors";
let currentIndex = 0;

async function loadCastData() {
  try {
    const response = await fetch("../assets/data/cast.json");

    if (!response.ok) {
      throw new Error("خطا در دریافت فایل cast.json");
    }

    castData = await response.json();

    renderCategory("actors");
  } catch (error) {
    console.error("Cast data error:", error);
    explorer.hidden = true;
    alert(
      "اطلاعات بازیگران و عوامل بارگذاری نشد. مسیر فایل cast.json را بررسی کن.",
    );
  }
}

function renderPerson(index) {
  const people = castData[currentCategory];

  if (!people || !people[index]) return;

  currentIndex = index;

  const person = people[index];

  selectedImage.src = person.image;
  selectedImage.alt = person.name;

  selectedName.textContent = person.name;
  selectedRole.textContent = person.role;
  selectedDescription.textContent = person.description;

  thumbnails.querySelectorAll(".cast-thumbnail").forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });

  const activeThumbnail = thumbnails.querySelector(".cast-thumbnail.active");

  activeThumbnail?.scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "center",
  });
}

function renderCategory(category) {
  currentCategory = category;
  currentIndex = 0;

  const people = castData[category];

  if (!people || people.length === 0) {
    explorer.hidden = true;
    return;
  }

  explorer.hidden = false;

  categoryLabel.textContent = category === "actors" ? "ACTORS" : "CREW";

  thumbnails.innerHTML = "";

  people.forEach((person, index) => {
    const button = document.createElement("button");

    button.className = "cast-thumbnail";
    button.type = "button";

    const image = document.createElement("img");
    image.src = person.image;
    image.alt = person.name;
    image.loading = "lazy";

    const name = document.createElement("span");
    name.textContent = person.name;

    button.append(image, name);

    button.addEventListener("click", () => {
      renderPerson(index);
    });

    thumbnails.appendChild(button);
  });

  categoryButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  renderPerson(0);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderCategory(button.dataset.category);
  });
});

prevButton.addEventListener("click", () => {
  const people = castData[currentCategory];

  if (!people.length) return;

  const previousIndex = (currentIndex - 1 + people.length) % people.length;

  renderPerson(previousIndex);
});

nextButton.addEventListener("click", () => {
  const people = castData[currentCategory];

  if (!people.length) return;

  const nextIndex = (currentIndex + 1) % people.length;

  renderPerson(nextIndex);
});

loadCastData();
