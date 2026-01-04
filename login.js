const form = document.getElementById("loginForm");
const messageBox = document.getElementById("login-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const loginInput = document.getElementById("username").value.trim(); // می‌تونه username یا email باشه
  const password = document.getElementById("password").value.trim();

  if (loginInput === "" || password === "") {
    showMessage(
      "لطفاً نام کاربری یا ایمیل و رمز عبور را وارد کنید ❌",
      "error"
    );
    return;
  }

  // گرفتن اطلاعات ذخیره‌شده از ثبت‌نام
  const savedUser = localStorage.getItem("username");
  const savedEmail = localStorage.getItem("email");
  const savedPass = localStorage.getItem("password");

  // بررسی: اگر ورودی برابر username یا email بود و رمز درست بود
  if (
    (loginInput === savedUser || loginInput === savedEmail) &&
    password === savedPass
  ) {
    showMessage("ورود موفقیت‌آمیز ✅", "success");
    form.reset();
    window.location.href = "dashboard.html";
  } else {
    showMessage("نام کاربری/ایمیل یا رمز عبور اشتباه است ❌", "error");
  }
});

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = type;
}

function togglePassword() {
  const passwordField = document.getElementById("password");
  passwordField.type = passwordField.type === "password" ? "text" : "password";
}
