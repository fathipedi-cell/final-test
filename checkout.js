document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const plan = params.get("plan") || localStorage.getItem("selectedPlan");

  const planTitle = document.getElementById("plan-title");
  const planDetails = document.getElementById("plan-details");

  if (plan === "fatburn") {
    planTitle.textContent = "چربی‌سوزی سریع";
    planDetails.textContent =
      "🔥 مناسب برای کاهش وزن و افزایش استقامت | مدت: ۴ هفته | سطح: مبتدی تا متوسط";
  } else if (plan === "muscle") {
    planTitle.textContent = "عضله‌سازی حرفه‌ای";
    planDetails.textContent =
      "🏋️ تمرکز بر حجم و قدرت عضلانی | مدت: ۸ هفته | سطح: متوسط تا پیشرفته";
  } else if (plan === "fitness") {
    planTitle.textContent = "آمادگی جسمانی کامل";
    planDetails.textContent =
      "⚡ ترکیب تمرینات هوازی و قدرتی | مدت: ۶ هفته | سطح: همه سطوح";
  } else {
    planTitle.textContent = "برنامه‌ای انتخاب نشده";
    planDetails.textContent = "لطفاً ابتدا یک برنامه انتخاب کنید.";
  }

  const confirmBtn = document.getElementById("confirm-plan");
  confirmBtn.addEventListener("click", () => {
    if (plan) {
      localStorage.setItem("confirmedPlan", plan);
      alert("برنامه شما با موفقیت ثبت شد ✅");
      // انتقال به صفحه پرداخت
      window.location.href = "payment.html";
    } else {
      alert("هیچ برنامه‌ای انتخاب نشده ❌");
    }
  });
});
