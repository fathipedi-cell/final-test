document.querySelectorAll(".program-card").forEach((card) => {
  const favBtn = document.createElement("button");
  favBtn.textContent = "⭐ افزودن به علاقه‌مندی‌ها";
  favBtn.classList.add("fav-btn");
  card.appendChild(favBtn);

  favBtn.addEventListener("click", () => {
    const title = card.querySelector(".program-title").textContent;
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favorites.includes(title)) {
      favorites.push(title);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      alert("برنامه به علاقه‌مندی‌ها اضافه شد ✅");
    }
  });
});
