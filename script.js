// Initialize Vanta network background with customization
let vantaEffect = null;
window.addEventListener('DOMContentLoaded', () => {
  if (!vantaEffect) {
    vantaEffect = VANTA.NET({
      el: '#vanta-bg',
      color: 0x0ff9eb,
      backgroundColor: 0x12161a,
      points: 18,
      maxDistance: 25,
      spacing: 20,
      mouseControls: true,
      touchControls: true,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0
    });
  }
  navigate('home');
  typeTechStack();

  // Attach listener for unavailable project links
  document.addEventListener('click', function(e) {
    if (e.target.matches('a[data-available="false"]')) {
      e.preventDefault();
      alert('This will be updated soon. Stay tuned!');
    }
  });
});

// Page navigation logic: show clicked page and hide others
function navigate(pageId) {
  document.querySelectorAll('.page').forEach((page) => {
    page.classList.add('hidden');
  });
  document.getElementById(pageId).classList.remove('hidden');
}

// Tech stack with icons typing animation
const techStack = [
  { name: "Java", icon: "<i class='bx bxl-java'></i>" },
  { name: "C", icon: "<i class='bx bx-code-alt'></i>" },
  { name: "C++", icon: "<i class='bx bxs-file'></i>" },
  { name: "Python", icon: "<i class='bx bxl-python'></i>" },
  { name: "JavaScript", icon: "<i class='bx bxl-javascript'></i>" },
  { name: "HTML5", icon: "<i class='bx bxl-html5'></i>" },
  { name: "CSS3", icon: "<i class='bx bxl-css3'></i>" },
  { name: "React", icon: "<i class='bx bxl-react'></i>" },
  { name: "Node.js", icon: "<i class='bx bxl-nodejs'></i>" },
  { name: "Git", icon: "<i class='bx bxl-git'></i>" },
  { name: "MongoDB", icon: "<i class='bx bxl-mongodb'></i>" }
];

let techIndex = 0;

function typeTechStack() {
  const display = document.querySelector('.tech-typing');
  if (!display) return;
  display.innerHTML = ''; // clear previous content

  // Insert icon and start typing the tech name with highlight color
  const { name, icon } = techStack[techIndex];
  
  // Create an inline container to hold icon and text
  const container = document.createElement("span");
  container.classList.add("tech-item");
  container.innerHTML = icon + " ";
  display.appendChild(container);

  let charIndex = 0;

  function typeLetter() {
    if (charIndex < name.length) {
      container.innerHTML = icon + " " + name.substring(0, charIndex + 1);
      charIndex++;
      setTimeout(typeLetter, 80);
    } else {
      setTimeout(() => {
        techIndex = (techIndex + 1) % techStack.length;
        typeTechStack();
      }, 1300);
    }
  }
  typeLetter();
}
