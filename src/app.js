import './styles.css';

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
$('#year').textContent = new Date().getFullYear();

const menuButton = $('.menu-toggle');
const mobileNav = $('.mobile-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  mobileNav.classList.remove('open');
  mobileNav.setAttribute('aria-hidden', 'true');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute(
    'aria-label',
    open ? 'Open navigation' : 'Close navigation'
  );
  mobileNav.classList.toggle('open', !open);
  mobileNav.setAttribute('aria-hidden', String(open));
});
$$('.mobile-nav a').forEach(link => link.addEventListener('click', closeMenu));

const filters = $$('.filter');
const projects = $$('.project');
filters.forEach(button =>
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    projects.forEach(project =>
      project.classList.toggle(
        'hidden',
        category !== 'all' && project.dataset.category !== category
      )
    );
  })
);

const modal = $('.modal');
const closeModal = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};
projects.forEach(project =>
  $('.project-open', project).addEventListener('click', () => {
    $('.modal-title')?.remove();
    $('#modal-title').textContent = project.dataset.title;
    $('.modal-type').textContent = project.dataset.type;
    $('.modal-desc').textContent = project.dataset.desc;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.modal-close').focus();
  })
);
$('.modal-close').addEventListener('click', closeModal);
$('.modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeModal();
    closeMenu();
  }
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries =>
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.12, rootMargin: '0px 0px -35px 0px' }
  );
  $$(
    '.section-tag, .intro-grid, .work-head, .filters, .project, .service-list a, .manifesto-copy, .founder-grid, .contact-copy'
  ).forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

if (window.matchMedia('(pointer:fine)').matches) {
  document.addEventListener(
    'pointermove',
    event => {
      document.documentElement.style.setProperty(
        '--pointer-x',
        event.clientX + 'px'
      );
      document.documentElement.style.setProperty(
        '--pointer-y',
        event.clientY + 'px'
      );
    },
    { passive: true }
  );
}
