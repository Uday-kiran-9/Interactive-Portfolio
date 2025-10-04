// Mobile Menu Toggle
const menuBtn = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', () => { mobileMenu.classList.toggle('hidden'); });

// Typewriter Animation
const typedText = document.getElementById('typed-text');
const roles = ["Software Development Engineer", "Full Stack Developer", "Data Analyst"];
let roleIndex = 0, charIndex = 0, typing = true;

function typeRole() {
  if(typing){
    if(charIndex < roles[roleIndex].length){
      typedText.textContent += roles[roleIndex][charIndex];
      charIndex++;
      setTimeout(typeRole, 100);
    } else {
      typing = false;
      setTimeout(typeRole, 1000);
    }
  } else {
    if(charIndex > 0){
      typedText.textContent = roles[roleIndex].substring(0, charIndex-1);
      charIndex--;
      setTimeout(typeRole, 50);
    } else {
      typing = true;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 200);
    }
  }
}
typeRole();
