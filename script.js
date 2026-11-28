$(document).ready(function () {

  // =========================================================
  // 1. تبديل اللغة (تعتمد على سمات data-en و data-ar في HTML)
  // =========================================================
  let currentLang = localStorage.getItem("portfolio_lang") || "en";

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);

    // ضبط اتجاه الصفحة ولغة المستند
    $("html").attr("lang", lang);
    $("html").attr("dir", lang === "ar" ? "rtl" : "ltr");

    // تبديل ملف Bootstrap بين النسخة العادية ونسخة RTL
    const bootstrapHref = lang === "ar"
      ? "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css"
      : "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    $("#bootstrap-css").attr("href", bootstrapHref);

    // تحديث جميع النصوص الموجودة في HTML تلقائياً
    $("[data-en][data-ar]").each(function () {
      const translatedText = $(this).attr("data-" + lang);
      $(this).text(translatedText);
    });

    // تحديث النصوص التوضيحية داخل حقول الإدخال (Placeholders)
    $("[data-en-placeholder][data-ar-placeholder]").each(function () {
      const translatedPlaceholder = $(this).attr("data-" + lang + "-placeholder");
      $(this).attr("placeholder", translatedPlaceholder);
    });
  }

  // تطبيق اللغة المحفوظة عند فتح الصفحة
  applyLanguage(currentLang);

  // زر تبديل اللغة
  $("#lang-toggle").on("click", function () {
    const nextLang = currentLang === "en" ? "ar" : "en";
    applyLanguage(nextLang);
  });


  // =========================================================
  // 2. تبديل الوضع الليلي والنهاري (Light / Dark Mode)
  // =========================================================
  let currentTheme = localStorage.getItem("portfolio_theme") || "light";

  function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem("portfolio_theme", theme);
    $("html").attr("data-bs-theme", theme);

    if (theme === "dark") {
      $("#theme-icon").removeClass("bi-moon-stars-fill").addClass("bi-sun-fill");
      $("#theme-text").attr("data-en", "Light Mode").attr("data-ar", "الوضع النهاري");
    } else {
      $("#theme-icon").removeClass("bi-sun-fill").addClass("bi-moon-stars-fill");
      $("#theme-text").attr("data-en", "Dark Mode").attr("data-ar", "الوضع الليلي");
    }

    // تحديث نص الزر حسب اللغة الحالية
    $("#theme-text").text($("#theme-text").attr("data-" + currentLang));
  }

  applyTheme(currentTheme);

  $("#theme-toggle").on("click", function () {
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
  });


  // =========================================================
  // 3. فلترة المشاريع حسب التخصص (Project Filtering)
  // =========================================================
  $(".filter-btn").on("click", function () {
    // تحديث شكل الزر النشط
    $(".filter-btn").removeClass("btn-primary active").addClass("btn-outline-primary");
    $(this).removeClass("btn-outline-primary").addClass("btn-primary active");

    const selectedCategory = $(this).data("filter");

    if (selectedCategory === "all") {
      $(".project-card-col").fadeIn(250);
    } else {
      $(".project-card-col").each(function () {
        const itemCategory = $(this).data("category");
        if (itemCategory === selectedCategory) {
          $(this).fadeIn(250);
        } else {
          $(this).hide();
        }
      });
    }
  });


  // =========================================================
  // 4. التحقق الفوري من نموذج التواصل (Real-Time Validation)
  // =========================================================
  function validateField($input) {
    const id = $input.attr("id");
    const val = $.trim($input.val());
    let isValid = false;

    if (id === "fullName") {
      isValid = val.length >= 3;
    } else if (id === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(val);
    } else if (id === "subject") {
      isValid = val.length >= 4;
    } else if (id === "message") {
      isValid = val.length >= 10;
    }

    if (isValid) {
      $input.removeClass("is-invalid").addClass("is-valid");
    } else {
      $input.removeClass("is-valid").addClass("is-invalid");
    }

    return isValid;
  }

  // التحقق أثناء الكتابة أو الخروج من الحقل
  $("#contact-form input, #contact-form textarea").on("input blur", function () {
    validateField($(this));
  });

  // عند إرسال النموذج
  $("#contact-form").on("submit", function (e) {
    e.preventDefault();

    let allValid = true;
    $("#contact-form input, #contact-form textarea").each(function () {
      if (!validateField($(this))) {
        allValid = false;
      }
    });

    if (allValid) {
      $("#form-success").removeClass("d-none");
      this.reset();
      $("#contact-form input, #contact-form textarea").removeClass("is-valid is-invalid");
    } else {
      $("#form-success").addClass("d-none");
    }
  });

});