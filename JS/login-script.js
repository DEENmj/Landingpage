// Get Bootstrap Tab instances
const loginTabEl = document.getElementById('login-tab');
const signupTabEl = document.getElementById('signup-tab');

const loginTab = new bootstrap.Tab(loginTabEl);
const signupTab = new bootstrap.Tab(signupTabEl);

// Links inside forms
const toLogin = document.getElementById('toLogin');
const toSignup = document.getElementById('toSignup');
const card = document.querySelector('.login-signup-card');

// Smooth height function
function adjustHeight() {
  const activePane = document.querySelector('.tab-pane.show.active');
  card.style.height = activePane.offsetHeight + 140 + 'px';
}

window.addEventListener('load', adjustHeight);
window.addEventListener('resize', adjustHeight);

// Link click events
toLogin.addEventListener('click', e => {
  e.preventDefault();
  loginTab.show(); // Use Bootstrap Tab method
  adjustHeight();
});

toSignup.addEventListener('click', e => {
  e.preventDefault();
  signupTab.show(); // Use Bootstrap Tab method
  adjustHeight();
});
