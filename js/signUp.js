// كود إنشاء الحساب الجديد
document.addEventListener("DOMContentLoaded", function () {
  // التحقق من تسجيل الدخول
  if (localStorage.getItem("isLoggedIn") === "true") {
    window.location.href = "dashboard.html";
    return;
  }

  // تفعيل تغيير الثيم
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;
  const savedTheme = localStorage.getItem("theme") || "light";
  body.setAttribute("data-theme", savedTheme);
  themeToggle.addEventListener("click", function () {
    const currentTheme = body.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    themeToggle.querySelector("i").className =
      newTheme === "dark" ? "fas fa-sun" : "fas fa-moon";
  });

  // إظهار/إخفاء الرقم السري
  const passwordToggle = document.getElementById("passwordToggle");
  const passwordInput = document.getElementById("password");
  const confirmPasswordToggle = document.getElementById(
    "confirmPasswordToggle"
  );
  const confirmPasswordInput = document.getElementById("confirmPassword");
  if (passwordToggle && passwordInput) {
    passwordToggle.addEventListener("click", function () {
      const type =
        passwordInput.getAttribute("type") === "password" ? "text" : "password";
      passwordInput.setAttribute("type", type);
      this.querySelector("i").className =
        type === "password" ? "fas fa-eye" : "fas fa-eye-slash";
    });
  }
  if (confirmPasswordToggle && confirmPasswordInput) {
    confirmPasswordToggle.addEventListener("click", function () {
      const type =
        confirmPasswordInput.getAttribute("type") === "password"
          ? "text"
          : "password";
      confirmPasswordInput.setAttribute("type", type);
      this.querySelector("i").className =
        type === "password" ? "fas fa-eye" : "fas fa-eye-slash";
    });
  }

  // التحقق من النموذج والشروط
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = registerForm.name.value.trim();
      const email = registerForm.email.value.trim();
      const password = registerForm.password.value.trim();
      const confirmPassword = registerForm.confirmPassword
        ? registerForm.confirmPassword.value.trim()
        : "";
      let errors = [];
      if (!name) errors.push("يرجى إدخال الاسم الكامل");
      if (!email) errors.push("يرجى إدخال البريد الإلكتروني");
      else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
        errors.push("البريد الإلكتروني غير صحيح");
      if (!password) errors.push("يرجى إدخال كلمة المرور");
      else if (password.length < 6)
        errors.push("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      if (confirmPasswordInput && password !== confirmPassword)
        errors.push("كلمة المرور غير متطابقة");
      if (errors.length) {
        showNotification(errors.join("<br>"), "error");
        return;
      }
      // حفظ بيانات المستخدم
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: Date.now(),
          name: name,
          email: email,
          role: "student",
          avatar: "https://via.placeholder.com/150",
        })
      );
      localStorage.setItem("isLoggedIn", "false");
      showNotification(
        "تم إنشاء الحساب بنجاح! سيتم تحويلك لتسجيل الدخول",
        "success"
      );
      setTimeout(function () {
        window.location.href = "login.html";
      }, 1200);
    });
  }

  // إشعارات
  function showNotification(message, type = "info") {
    const old = document.querySelector(".notification");
    if (old) old.remove();
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `<div class=\"notification-content\"><i class=\"fas ${getIcon(
      type
    )}\"></i><span>${message}</span><button class=\"notification-close\"><i class=\"fas fa-times\"></i></button></div>`;
    notification.style.cssText =
      "position:fixed;top:100px;right:20px;background:" +
      getColor(type) +
      ";color:white;padding:1rem 1.5rem;border-radius:0.5rem;box-shadow:0 10px 15px -3px rgba(0,0,0,0.1);z-index:10000;transform:translateX(100%);transition:transform 0.3s;max-width:400px;";
    document.body.appendChild(notification);
    setTimeout(() => (notification.style.transform = "translateX(0)"), 100);
    notification.querySelector(".notification-close").onclick = function () {
      notification.style.transform = "translateX(100%)";
      setTimeout(() => notification.remove(), 300);
    };
    setTimeout(() => {
      if (notification.parentNode) {
        notification.style.transform = "translateX(100%)";
        setTimeout(() => notification.remove(), 300);
      }
    }, 5000);
  }
  function getIcon(type) {
    if (type === "success") return "fa-check-circle";
    if (type === "error") return "fa-exclamation-circle";
    if (type === "warning") return "fa-exclamation-triangle";
    return "fa-info-circle";
  }
  function getColor(type) {
    if (type === "success") return "#10b981";
    if (type === "error") return "#ef4444";
    if (type === "warning") return "#f59e0b";
    return "#3b82f6";
  }
});
