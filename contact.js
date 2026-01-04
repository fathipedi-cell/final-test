const form = document.getElementById("contactForm");
const messageBox = document.getElementById("form-message");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // جلوگیری از ارسال پیش‌فرض

  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const message = form.querySelector("textarea").value.trim();

  // اعتبارسنجی ساده
  if (name === "" || email === "" || message === "") {
    showMessage("لطفاً همه فیلدها را پر کنید ❌", "error");
    return;
  }

  // بررسی ایمیل معتبر
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    showMessage("ایمیل معتبر وارد کنید ❌", "error");
    return;
  }

  // اگر همه چیز درست بود
  showMessage("پیام شما با موفقیت ارسال شد ✅", "success");
  form.reset(); // پاک کردن فرم
});

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = type;
}
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const message = form.querySelector("textarea").value.trim();

  const subject = "پیام جدید از فرم تماس باشگاه پدرام";
  const body = `نام: ${name}\nایمیل: ${email}\nپیام: ${message}`;

  window.location.href = `mailto:info@pedramgym.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
});
