// وضع ليلي / نهاري بسيط وسهل الاستخدام
// نحفظ اختيار المستخدم في localStorage حتى يبقى الوضع ثابت بعد إعادة تحميل الصفحة.

function setDarkMode(enabled) {
  document.documentElement.classList.toggle('dark', enabled);
  localStorage.setItem('lovingHomesDarkMode', enabled ? '1' : '0');
  updateDarkModeToggleText();
}

function isDarkMode() {
  // إذا ثبت في localStorage استخدمه، وإلا اتبع إعداد النظام (prefers-color-scheme)
  const stored = localStorage.getItem('lovingHomesDarkMode');
  if (stored === '1' || stored === '0') {
    return stored === '1';
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function updateDarkModeToggleText() {
  const btn = document.getElementById('darkModeToggle');
  if (!btn) return;
  if (document.documentElement.classList.contains('dark')) {
    btn.textContent = 'الوضع النهاري';
  } else {
    btn.textContent = 'الوضع الليلي';
  }
}

function toggleDarkMode() {
  setDarkMode(!document.documentElement.classList.contains('dark'));
}

window.addEventListener('DOMContentLoaded', () => {
  setDarkMode(isDarkMode());
});
