document.addEventListener("DOMContentLoaded", () => {
  const plan = localStorage.getItem("confirmedPlan");

  const planElement = document.getElementById("selected-plan");
  const priceElement = document.getElementById("plan-price");

  if (plan === "fatburn") {
    planElement.textContent = "برنامه انتخابی: چربی‌سوزی سریع";
    priceElement.textContent = "مبلغ: 500,000 تومان";
  } else if (plan === "muscle") {
    planElement.textContent = "برنامه انتخابی: عضله‌سازی حرفه‌ای";
    priceElement.textContent = "مبلغ: 800,000 تومان";
  } else if (plan === "fitness") {
    planElement.textContent = "برنامه انتخابی: آمادگی جسمانی کامل";
    priceElement.textContent = "مبلغ: 600,000 تومان";
  } else {
    planElement.textContent = "برنامه‌ای انتخاب نشده";
    priceElement.textContent = "مبلغ: -";
  }

  const form = document.getElementById("paymentForm");
  const messageBox = document.getElementById("payment-message");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = form
      .querySelector("input[placeholder='نام کامل']")
      .value.trim();
    const cardNumber = form
      .querySelector("input[placeholder='شماره کارت']")
      .value.trim();
    const cvv2 = form.querySelector("input[placeholder='CVV2']").value.trim();
    const expiry = form
      .querySelector("input[placeholder='تاریخ انقضا']")
      .value.trim();

    // اعتبارسنجی نام
    const nameRegex = /^[آ-یa-zA-Z\s]+$/;
    if (!nameRegex.test(fullName)) {
      messageBox.textContent = "نام کامل معتبر نیست ❌";
      messageBox.style.color = "red";
      return;
    }

    // اعتبارسنجی شماره کارت (۱۶ رقم)
    const cardRegex = /^\d{16}$/;
    if (!cardRegex.test(cardNumber)) {
      messageBox.textContent = "شماره کارت باید ۱۶ رقم باشد ❌";
      messageBox.style.color = "red";
      return;
    }

    // اعتبارسنجی CVV2 (۳ یا ۴ رقم)
    const cvvRegex = /^\d{3,4}$/;
    if (!cvvRegex.test(cvv2)) {
      messageBox.textContent = "CVV2 باید ۳ یا ۴ رقم باشد ❌";
      messageBox.style.color = "red";
      return;
    }

    // اعتبارسنجی تاریخ انقضا (MM/YY)
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expiryRegex.test(expiry)) {
      messageBox.textContent = "تاریخ انقضا باید به صورت MM/YY باشد ❌";
      messageBox.style.color = "red";
      return;
    }

    // شبیه‌سازی پرداخت موفق
    messageBox.textContent = "پرداخت با موفقیت انجام شد ✅";
    messageBox.style.color = "green";

    localStorage.setItem("paymentStatus", "success");

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 2000);
  });
});
