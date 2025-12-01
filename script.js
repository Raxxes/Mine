/* ====== PRELOADER ====== */
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (pre) {
    pre.style.opacity = '0';
    pre.style.pointerEvents = 'none';
    setTimeout(()=> pre.remove(), 600);
  }
  // run reveal on load
  revealSections();
});

/* ====== TYPING ANIMATION (home) ====== */
function Typewriter(el, words, wait=1600){
  this.el = el; this.words = words; this.txt = ''; this.wordIndex = 0; this.wait = parseInt(wait,10); this.isDeleting = false;
  this.type();
}
Typewriter.prototype.type = function(){
  const current = this.wordIndex % this.words.length;
  const full = this.words[current];
  if(this.isDeleting){
    this.txt = full.substring(0, this.txt.length - 1);
  } else {
    this.txt = full.substring(0, this.txt.length + 1);
  }
  this.el.innerHTML = `<span class="typing">${this.txt}</span><span class="caret"></span>`;
  let typeSpeed = 100;
  if(this.isDeleting) typeSpeed /= 2;
  if(!this.isDeleting && this.txt === full){
    typeSpeed = this.wait; this.isDeleting = true;
  } else if(this.isDeleting && this.txt === ''){
    this.isDeleting = false; this.wordIndex++; typeSpeed = 400;
  }
  setTimeout(()=> this.type(), typeSpeed);
};

/* init typewriter if element exists */
document.addEventListener('DOMContentLoaded', () => {
  const el = document.querySelector('.typewriter');
  if(el){
    const words = JSON.parse(el.getAttribute('data-words'));
    new Typewriter(el, words, el.getAttribute('data-wait'));
  }

  /* THEME TOGGLE */
  const tog = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if(saved) root.setAttribute('data-theme', saved);
  if(tog){
    tog.addEventListener('click', () => {
      const cur = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', cur);
      localStorage.setItem('theme', cur);
    });
  }

  /* highlight active nav based on location hash or path */
  const links = document.querySelectorAll('.nav a');
  const path = window.location.pathname.split('/').pop();
  links.forEach(a => {
    const href = a.getAttribute('href');
    if(href === ('#' + (location.hash ? location.hash.replace('#','') : path.replace('.html','')) ) || href === path) {
      a.classList.add('active');
    }
    // Also ensure click smooth close behavior for mobile (if added)
    a.addEventListener('click', ()=> links.forEach(x=>x.classList.remove('active')) );
  });

});

/* ====== SCROLL REVEAL SIMPLE ====== */
function revealSections(){
  const secs = document.querySelectorAll('.section, .hero, .profile-card, .card');
  secs.forEach((s,i) => {
    s.style.opacity = 0; s.style.transform = 'translateY(18px)';
    setTimeout(()=> {
      s.style.transition = 'all .7s cubic-bezier(.2,.9,.2,1)';
      s.style.opacity = 1; s.style.transform = 'translateY(0)';
    }, 120 + i*80);
  });
}
window.addEventListener('load', revealSections);

/* small helper to scroll to section with offset for fixed header */
function goTo(id){
  const el = document.getElementById(id);
  if(!el) return;
  window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
}

(function(){
  emailjs.init("5uf7FDROdQjyFI4uE");
})();

document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();

  const emailInput = document.querySelector('input[name="email"]').value;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailInput)) {
    alert("Aree bhai 😄 sahi email daalo!");
    return;
  }

  emailjs.sendForm(
    "service_6x1mgqi",
    "template_777oxsd",
    this
  ).then(() => {
    window.location.href = "thankyou.html";
  }).catch(() => {
    alert("Error 😅 thoda baad try karo");
  });
});