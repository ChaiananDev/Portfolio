const toggle = document.querySelector('.menu-toggle');
const links = document.getElementById('nav-links');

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