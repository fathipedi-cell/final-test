const form = document.getElementById("signupForm");
const messageBox = document.getElementById("signup-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const fullName = form
    .querySelector('input[placeholder="نام کامل"]')
    .value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const username = form
    .querySelector('input[placeholder="نام کاربری"]')
    .value.trim();
  const password = form.querySelector("#password").value.trim();

  if (fullName === "" || email === "" || username === "" || password === "") {
    showMessage("لطفاً همه فیلدها را پر کنید ❌", "error");
    return;
  }

  // بررسی ایمیل معتبر
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    showMessage("ایمیل معتبر وارد کنید ❌", "error");
    return;
  }

  // ✅ ذخیره اطلاعات کاربر در LocalStorage
  localStorage.setItem("fullname", fullName);
  localStorage.setItem("email", email);
  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  showMessage("ثبت‌نام با موفقیت انجام شد ✅", "success");
  form.reset();
});

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = type;
}

function togglePassword() {
  const passwordField = document.getElementById("password");
  const icon = document.querySelector(".toggle-password");

  if (passwordField.type === "password") {
    passwordField.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    passwordField.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}
