const themeBtn = document.getElementById("them-btn");
const statusBtn = document.getElementById("status-btn");
const statusBadge = document.getElementById("status-badge");

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeBtn.textContent = isDark ? "الوضع النهاري" : "الوضع الليلي";
});

statusBtn.addEventListener("click", () => {
  const isBusy = statusBadge.classList.toggle("busy");
  statusBadge.textContent = isBusy ? "مشغول" : "متاح للعمل";
  statusBtn.textContent = isBusy
    ? "تحويل الحالة الى متاح للعمل"
    : "تحويل الحالة الى مشغول";
});
