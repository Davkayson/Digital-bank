const menuButton = document.querySelector('.hamburger-menu');
const closeButton = document.querySelector('.close');
const mobileMenuSection = document.querySelector('.menu-section');
const bodyElement = document.getElementsByTagName('body');


const query = window.matchMedia('(max-width: 578px)');
function MobileChange(e) {
  if (e.matches) {
    menuButton.style.display = 'flex';
    mobileMenuSection.style = 'none';
  } else {
    menuButton.style.display = 'none'
    mobileMenuSection.style = 'none'
  }
}
query.addEventListener('change', MobileChange);
MobileChange(query);

menuButton.addEventListener('click', () => {
  menuButton.style.display = 'none';
  closeButton.style.display = 'block';
  mobileMenuSection.style.display = 'flex';
});


closeButton.addEventListener('click', () => {
  closeButton.style.display = 'none';
  menuButton.style.display = 'flex';
  mobileMenuSection.style.display = 'none';
})

