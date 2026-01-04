document.addEventListener("DOMContentLoaded", () => {
  const userName = localStorage.getItem("username") || "کاربر نمونه";
  document.querySelector(".card p strong").textContent = `نام: ${userName}`;
});
