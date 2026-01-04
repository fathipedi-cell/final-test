//index

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".main-menu ul");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("show");
});

function checkGymStatus() {
  const now = new Date();
  const day = now.getDay(); // 0=یکشنبه ... 6=شنبه
  const hour = now.getHours();

  let status = "باشگاه بسته است ❌";

  // شنبه تا پنج‌شنبه (شنبه=6، یکشنبه=0 تا پنج‌شنبه=4)
  if ((day >= 0 && day <= 4) || day === 6) {
    if (hour >= 8 && hour < 22) {
      status = "باشگاه باز است ✅";
    }
  }

  document.getElementById("gym-status").textContent = status;
}

checkGymStatus();

//contact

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
