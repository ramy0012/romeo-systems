document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');
  let open = false;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  menuBtn?.addEventListener('click', () => {
    open = !open;
    mobileNav.classList.toggle('open', open);
    const spans = menuBtn.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(3.75px) rotate(45deg)';
      spans[1].style.transform = 'translateY(-3.75px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.transform = '';
    }
  });

  mobileNav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      open = false;
      mobileNav.classList.remove('open');
      const spans = menuBtn.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.transform = '';
    });
  });
});