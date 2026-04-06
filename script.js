// Smooth scroll
document.querySelectorAll('a.nav-link, .btn').forEach(link => {
    link.addEventListener('click', function(e) {
        if(this.hash !== "") {
            e.preventDefault();
            document.querySelector(this.hash).scrollIntoView({behavior:'smooth'});
        }
    });
});
const bars = document.querySelectorAll('.progress-bar');

window.addEventListener('scroll', () => {
  bars.forEach(bar => {
    let position = bar.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if(position < screenHeight){
      bar.style.width = bar.getAttribute('style').split(':')[1];
    }
  });
});
// Typing animation
const textArray = ["Front-End Developer", "Web Designer", "Freelancer"];
let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  if (index < textArray.length) {
    if (!isDeleting && charIndex <= textArray[index].length) {
      currentText = textArray[index].substring(0, charIndex++);
    } else if (isDeleting && charIndex >= 0) {
      currentText = textArray[index].substring(0, charIndex--);
    }

    document.getElementById("typing").textContent = currentText;

    if (charIndex === textArray[index].length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    } else if (charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % textArray.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }
}

typeEffect();
// Dark mode toggle
document.getElementById("darkModeToggle").onclick = function () {
  document.body.classList.toggle("dark-mode");
};
const projects = {
  p1: {
    title: "Portfolio Website",
    desc: "A complete responsive portfolio with modern UI and animations.",
    image: "https://via.placeholder.com/600x300?text=Portfolio",
    live: "#",
    github: "#"
  },
  p2: {
    title: "E-commerce UI",
    desc: "Modern shopping interface with responsive layout.",
    image: "https://via.placeholder.com/600x300?text=Ecommerce",
    live: "#",
    github: "#"
  },
  p3: {
    title: "Blog Template",
    desc: "Clean and responsive blog layout design.",
    image: "https://via.placeholder.com/600x300?text=Blog",
    live: "#",
    github: "#"
  }
};

function openProject(id) {
  const project = projects[id];

  document.getElementById("projectTitle").innerText = project.title;
  document.getElementById("projectDesc").innerText = project.desc;
  document.getElementById("sliderImg").src = project.image;
  document.getElementById("liveBtn").href = project.live;
  document.getElementById("githubBtn").href = project.github;

  document.getElementById("projectModal").style.display = "block";
}

function closeProject() {
  document.getElementById("projectModal").style.display = "none";
}