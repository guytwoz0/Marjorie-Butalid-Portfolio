
/* =========================================
   1. PERSONAL INFORMATION
========================================= */

// Change these details to your own.

const personalInfo = {
  name: " MARJORIE D. BUTALID ",
  email: "your@email.com",
  roles: [
    "Student",
    "Creative Thinker",
    "Future Developer",
    "Technology Enthusiast"
  ]
};


/* =========================================
   2. MY SKILLS
========================================= */

// ADD MORE SKILLS BY COPYING AN OBJECT.

const skills = [
  {
    icon: "⌘",
    name: "PowerPoint",
    description: "Creating organized, informative, and creative presentations."
  },
  {
    icon: "✧",
    name: "Editing",
    description: "Editing digital content and improving visual presentations."
  },
  {
    icon: "⚡",
    name: "Teamwork",
    description: "Working and cooperating with others to achieve common goals."
  },
  {
    icon: "◈",
    name: "Creativity",
    description: "Exploring new ideas and expressing creativity through DIY projects."
  },
  {
    icon: "◇",
    name: "Time Management",
    description: "Balancing school responsibilities and personal activities."
  },
  {
    icon: "▣",
    name: "Problem Solving",
    description: "Finding practical solutions and learning from challenges."
  }

];


/* =========================================
   3. MY PROJECTS
========================================= */

// ADD MORE PROJECTS BY COPYING AN OBJECT.
// Use image: "images/my-project.jpg" if you have a screenshot.
// Leave image empty to use the artistic placeholder.

const projects = [
  {
    title: " ABOUT",
    category: " My Story",
    description: "I am Marjorie D. Butalid from Liloan," +
      " Cebu. I completed my elementary and high school " +
      "education at Lataban Elementary School and Lataban " +
      "National High School. I am a hardworking and ambitious s" +
      "tudent who believes in continuous learning, personal " +
      "development, and creating a better future.",
    icon: "</>",
    image: "",
    link: "#"
  },
  {
    title: "PURPOSE",
    category: "My Goals",
    description: "My biggest dream is to " +
      "become a successful and financially " +
      "independent woman. I aspire to build " +
      "my career in Japan, experience living in" +
      " a different country, support my parents," +
      " and create a comfortable and meaningful " +
      "life through my own hard work.",
    icon: "✧",
    image: "",
    link: "#"
  },
  {
    title: "PASSION",
    category: "My Interests",
    description: "I enjoy skating, motorcycle riding," +
      "yoga, jogging, playing online games, and exploring" +
      " new activities. I also enjoy editing and DIY projects." +
      " I love learning things I haven't experienced before" +
      " because every new skill gives me an opportunity to grow.",
    icon: "{ }",
    image: "",
    link: "#"
  },

];


/* =========================================
   4. MY ACHIEVEMENTS
========================================= */

// ADD MORE ACHIEVEMENTS BY COPYING AN OBJECT.

const achievements = [
  {
    icon: "🏆",
    title: "First District-Level Competition Representative",
    description: "Represented my school in a district-level competition " +
      "against students from other schools. 2020–2021" +
      "ALS Skills Training Participation" +
      "Participated in Reflexology and Pastry training to develop practical and technical skills.",
    year: "2020–2021"
  },
  {
    icon: "✧",
    title: "Academic Achievement",
    description: "– With Honors" +
      "Recognized for academic performance and dedication during my Senior High School years.",
    year: "2023–2024"
  },

];


/* =========================================
   5. DISPLAY SKILLS
========================================= */

const skillsContainer = document.getElementById("skillsContainer");

skillsContainer.innerHTML = skills.map(skill => `
    <div class="skill-card reveal">
        <div class="skill-icon">${skill.icon}</div>
        <h3>${skill.name}</h3>
        <p>${skill.description}</p>
    </div>
`).join("");


/* =========================================
   6. DISPLAY PROJECTS
========================================= */

const projectsContainer = document.getElementById("projectsContainer");

projectsContainer.innerHTML = projects.map(project => `

    <article class="project-card reveal">

        <div class="project-image">

            ${project.image
  ? `<img src="${project.image}" alt="${project.title}">`
  : `<span>${project.icon}</span>`
}

        </div>

        <div class="project-content">

            <span class="project-category">
                ${project.category}
            </span>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <a href="${project.link}"
               class="project-link"
               ${project.link.startsWith("http")
  ? 'target="_blank" rel="noopener noreferrer"'
  : ''}>
                View Project ↗
            </a>

        </div>

    </article>

`).join("");


/* =========================================
   7. DISPLAY ACHIEVEMENTS
========================================= */

const achievementsContainer =
  document.getElementById("achievementsContainer");

achievementsContainer.innerHTML = achievements.map(item => `

    <div class="achievement-item reveal">

        <div class="achievement-icon">
            ${item.icon}
        </div>

        <div class="achievement-info">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        </div>

        <span class="achievement-year">
            ${item.year}
        </span>

    </div>

`).join("");


/* =========================================
   8. TYPING ANIMATION
========================================= */

const typingText = document.getElementById("typingText");

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {

  const currentRole = personalInfo.roles[roleIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typingText.textContent =
    currentRole.substring(0, characterIndex);

  let speed = deleting ? 45 : 100;

  if (!deleting && characterIndex === currentRole.length) {

    deleting = true;
    speed = 1400;

  } else if (deleting && characterIndex === 0) {

    deleting = false;

    roleIndex = (roleIndex + 1) % personalInfo.roles.length;

    speed = 400;

  }

  setTimeout(typeAnimation, speed);
}

typeAnimation();


/* =========================================
   9. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("show");

  menuToggle.setAttribute("aria-expanded", isOpen);

});

document.querySelectorAll(".nav-link").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");

  });

});


/* =========================================
   10. SCROLL REVEAL ANIMATION
========================================= */

const revealObserver = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      revealObserver.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});


function observeRevealElements() {

  document.querySelectorAll(".reveal:not(.visible)")
    .forEach(element => {
      revealObserver.observe(element);
    });

}

observeRevealElements();


/* =========================================
   11. ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") ===
          `#${entry.target.id}`) {

          link.classList.add("active");

        }

      });

    }

  });

}, {
  threshold: 0.35
});

sections.forEach(section => {
  sectionObserver.observe(section);
});


/* =========================================
   12. AUTOMATIC COPYRIGHT YEAR
========================================= */

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


/* =========================================
   13. PERSONAL INFORMATION
========================================= */

// Automatically update your name and email links.

document.querySelectorAll(".hero h1").forEach(element => {
  element.innerHTML =
    `${personalInfo.name}<span class="gradient-text">.</span>`;
});

document.querySelectorAll(".about-content strong").forEach(element => {
  element.textContent = personalInfo.name;
});

document.querySelectorAll(".about-details strong").forEach(element => {
  if (element.textContent === "Your Name") {
    element.textContent = personalInfo.name;
  }
});

document.querySelectorAll('a[href="mailto:your@email.com"]')
  .forEach(link => {
    link.href = `mailto:${personalInfo.email}`;
  });
