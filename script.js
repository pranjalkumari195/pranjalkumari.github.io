// Small client-side behavior
function handleContact(e){
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  alert(`Thanks ${name}! Your message has been noted. (This demo doesn't send emails.)`);
  // clear form
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('message').value = '';
  return false;
}

// Optional: track active nav link
window.addEventListener('DOMContentLoaded', ()=>{
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(l => {
    if(l.href === location.href || l.href === location.pathname) l.classList.add('active');
  })
})

/* -------------------------------
   Subscribe Modal Functionality
--------------------------------*/
const modal = document.getElementById('subscribeModal');
const btn = document.querySelector('.subscribe-btn');
const closeBtn = document.querySelector('.modal .close');
const submitBtn = document.getElementById('modal-submit');

btn.addEventListener('click', (e)=>{
    e.preventDefault();
    modal.style.display = "block";
});

closeBtn.addEventListener('click', ()=>{
    modal.style.display = "none";
});

window.addEventListener('click', (e)=>{
    if(e.target === modal) modal.style.display = "none";
});

submitBtn.addEventListener('click', ()=>{
    const email = document.getElementById('modal-email').value;
    if(email){
        alert(`Thanks for subscribing with ${email}!`);
        document.getElementById('modal-email').value = '';
        modal.style.display = "none";
    } else {
        alert("Please enter a valid email.");
    }
});
/* -------------------------------
   Subscribe Modal with Animation
--------------------------------*/
const modal = document.getElementById('subscribeModal');
const btn = document.querySelector('.subscribe-btn');
const closeBtn = document.querySelector('.modal .close');
const submitBtn = document.getElementById('modal-submit');

// Show modal with fade-in
btn.addEventListener('click', (e)=>{
    e.preventDefault();
    modal.classList.add('show');
});

// Close modal on X click
closeBtn.addEventListener('click', ()=>{
    modal.classList.remove('show');
    setTimeout(()=>{ modal.style.display = 'none'; }, 400);
});

// Close modal on click outside
window.addEventListener('click', (e)=>{
    if(e.target === modal){
        modal.classList.remove('show');
        setTimeout(()=>{ modal.style.display = 'none'; }, 400);
    }
});

// Subscribe button inside modal
submitBtn.addEventListener('click', ()=>{
    const email = document.getElementById('modal-email').value;
    if(email){
        alert(`Thanks for subscribing with ${email}!`);
        document.getElementById('modal-email').value = '';
        modal.classList.remove('show');
        setTimeout(()=>{ modal.style.display = 'none'; }, 400);
    } else {
        alert("Please enter a valid email.");
    }
});
