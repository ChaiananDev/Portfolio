const toggle = document.querySelector('.menu-toggle');
const links = document.getElementById('nav-links');
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  // กดขีด → เปิด/ปิดเมนู
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // กดลิงก์ในเมนู → ปิดเมนูอัตโนมัติ
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

//theme toggle
  
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

//   const themeBtn = document.querySelector('.theme-toggle');
//   const icon = themeBtn.querySelector('.theme-icon');

//   function applyIcon() {
//     const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
//     icon.textContent = isDark ? '☀️' : '🌙';
//   }

//   themeBtn.addEventListener('click', () => {
//     const root = document.documentElement;
//     const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
//     if (next === 'dark') root.setAttribute('data-theme', 'dark');
//     else root.removeAttribute('data-theme');
//     localStorage.setItem('theme', next);
//     applyIcon();
//   });
