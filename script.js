const burgerBtn = document.querySelector('.burger__btn');
const nav = document.querySelector('.nav');
const navItems = document.querySelectorAll('.nav__item');
const navActive = document.querySelectorAll('.nav__active');
const headerLogo = document.querySelectorAll('.logo');



burgerBtn.addEventListener('click', () => {
  nav.classList.toggle('nav__active');
  burgerBtn.classList.toggle('burger__btn-active');
  document.body.classList.toggle('no-scroll');

  headerLogo.forEach(item => {
    item.classList.toggle('logo__hidden');
  })
})

navItems.forEach(item => {
  item.addEventListener('click', () => {
    nav.classList.toggle('nav__active');
    burgerBtn.classList.toggle('burger__btn-active');
    document.body.classList.remove('no-scroll');
  });
})

const year = document.querySelector('.year');
const thisYear = new Date().getFullYear();
year.textContent = thisYear;
