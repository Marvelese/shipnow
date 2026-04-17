// script.js — ShipNow (mobile menu, smooth scroll, animations, simulated actions)

/* Mobile menu toggle
   Works across pages: each page uses the same IDs for hamburger/nav list */
function setupMobile(hamburgerId, navListId){
  const hb = document.getElementById(hamburgerId);
  const nl = document.getElementById(navListId);
  if(!hb || !nl) return;
  hb.addEventListener('click', () => {
    if (nl.style.display === 'flex') nl.style.display = 'none';
    else nl.style.display = 'flex';
  });
  // close on nav link click (mobile)
  nl.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=>{
    if(window.innerWidth < 720) nl.style.display = 'none';
  }));
}

// call for all pages (IDs used in HTML)
setupMobile('hamburger','navLinks');
setupMobile('hamburgerSvc','navLinksSvc');
setupMobile('hamburgerTrack','navLinksTrack');
setupMobile('hamburgerPrice','navLinksPrice');
setupMobile('hamburgerContact','navLinksContact');

// smooth-scrolling anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if(href === '#') return;
    const target = document.querySelector(href);
    if(target){
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Intersection observer for fade-in animations
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add('visible');
  });
},{ threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

/* Quick Quote (index) */
const quoteBtn = document.getElementById('quoteBtn');
if(quoteBtn){
  quoteBtn.addEventListener('click', () => {
    const f = document.getElementById('qFrom').value || 'Unknown';
    const t = document.getElementById('qTo').value || 'Unknown';
    const w = parseFloat(document.getElementById('qWeight').value) || 1;
    const svc = document.getElementById('qService').value;
    let base = 5;
    if(svc === 'express') base *= 1.6;
    if(svc === 'overnight') base *= 2.4;
    const cost = (base * Math.max(1, w)).toFixed(2);
    alert(`Quote: ${f} → ${t}\nService: ${svc}\nEstimated: $${cost}`);
  });
}

/* Tracking simulation (tracking page) */
const trackBtn = document.getElementById('trackNow');
if(trackBtn){
  trackBtn.addEventListener('click', () => {
    const num = document.getElementById('trackNumber').value.trim();
    const out = document.getElementById('trackResult');
    if(!num){ alert('Please enter a tracking number.'); return; }
    const statuses = [
      'Label created — awaiting pickup',
      'Picked up — in transit',
      'Arrived at sorting facility',
      'Out for delivery',
      'Delivered'
    ];
    const idx = Math.floor(Math.random() * statuses.length);
    out.innerHTML = `<strong>${num}</strong><div class="muted">${statuses[idx]}</div>`;
  });
}

/* Contact mock submit */
const sendContact = document.getElementById('sendContact');
if(sendContact){
  sendContact.addEventListener('click', () => {
    const name = document.getElementById('cName').value || 'Guest';
    const email = document.getElementById('cEmail').value || '';
    const msg = document.getElementById('cMsg').value || '';
    if(!email || !msg){ alert('Please enter both email and message.'); return; }
    alert(`Thanks ${name}! We will reply to ${email} shortly.`);
    document.getElementById('contactForm').reset();
  });
}

/* pricing choose buttons */
document.querySelectorAll('.choose-plan').forEach(b => {
  b.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Thanks — our sales team will contact you about this plan.');
  });
});
