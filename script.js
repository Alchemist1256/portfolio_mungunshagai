/* CURSOR FOLLOW */
const cursor = document.querySelector('.cursor');
window.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

/* TRUE INFINITE LOOP */
const wrapper = document.querySelector('.items-wrapper');
wrapper.innerHTML += wrapper.innerHTML;
const typedName = document.getElementById("typed-name");
const text = "Mungunshagai";
let index = 0;
let forward = true;

function typeEffect() {
    if (forward) {
        typedName.textContent = text.slice(0, index + 1);
        index++;
        if (index === text.length) forward = false;
    } else {
        typedName.textContent = text.slice(0, index - 1);
        index--;
        if (index === 0) forward = true;
    }
    setTimeout(typeEffect, 150); // typing speed (ms)
}

typeEffect();
const card = document.querySelector(".tilt-card");

card.addEventListener("mousemove", (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left; // mouse x inside card
  const y = e.clientY - rect.top;  // mouse y inside card

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((y - centerY) / centerY) * 10; // max 10deg
  const rotateY = ((x - centerX) / centerX) * 10;

  card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
});

card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateX(0deg) rotateY(0deg)";
});
