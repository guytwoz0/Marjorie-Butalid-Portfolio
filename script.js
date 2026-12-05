
/* =====================================
   MARJORIE D. BUTALID - PORTFOLIO
   Website functionality and content
===================================== */

/* SKILLS
   Add another object to add a new skill.
*/
const skills = [
    {
        number: "01",
        title: "PowerPoint",
        description: "Creating organized, informative, and creative presentations."
    },
    {
        number: "02",
        title: "Editing",
        description: "Editing digital content and improving visual presentations."
    },
    {
        number: "03",
        title: "Teamwork",
        description: "Working and cooperating with others to achieve common goals."
    },
    {
        number: "04",
        title: "Creativity",
        description: "Exploring new ideas and expressing creativity through DIY projects."
    },
    {
        number: "05",
        title: "Time Management",
        description: "Balancing school responsibilities and personal activities."
    },
    {
        number: "06",
        title: "Problem Solving",
        description: "Finding practical solutions and learning from challenges."
    }
];

/* ABOUT ME - THREE CARDS
   Add another object to add another story card.
*/
const stories = [
    {
        number: "01",
        category: "ABOUT",
        title: "My Story",
        description: "I am Marjorie D. Butalid from Liloan, Cebu. I completed my elementary and high school education at Lataban Elementary School and Lataban National High School. I am a hardworking and ambitious student who believes in continuous learning, personal development, and creating a better future."
    },
    {
        number: "02",
        category: "PURPOSE",
        title: "My Goals",
        description: "My biggest dream is to become a successful and financially independent woman. I aspire to build my career in Japan, experience living in a different country, support my parents, and create a comfortable and meaningful life through my own hard work."
    },
    {
        number: "03",
        category: "PASSION",
        title: "My Interests",
        description: "I enjoy skating, motorcycle riding, yoga, jogging, playing online games, and exploring new activities. I also enjoy editing and DIY projects. I love learning things I haven't experienced before because every new skill gives me an opportunity to grow."
    }
];

/* ACHIEVEMENTS
   Add another object to add another achievement.
*/
const achievements = [
    {
        number: "01",
        title: "District-Level Competition Representative",
        description: "Represented my school in a district-level competition against students from other schools.",
        year: "2020–2021"
    },
    {
        number: "02",
        title: "ALS Skills Training Participation",
        description: "Participated in Reflexology and Pastry training to develop practical and technical skills.",
        year: "2024–2025"
    },
    {
        number: "03",
        title: "Academic Achievement – With Honors",
        description: "Recognized for academic performance and dedication during my Senior High School years.",
        year: "2023–2024"
    }
];

/* DISPLAY SKILL CARDS */
const skillsContainer = document.getElementById("skillsContainer");

skills.forEach(skill => {
    const card = document.createElement("article");
    card.className = "skill-card reveal";

    card.innerHTML = `
        <span class="card-number">${skill.number} / SKILL</span>
        <h3>${skill.title}</h3>
        <p>${skill.description}</p>
    `;

    skillsContainer.appendChild(card);
});

/* DISPLAY STORY CARDS */
const storyContainer = document.getElementById("storyContainer");

stories.forEach(story => {
    const card = document.createElement("article");
    card.className = "story-card reveal";

    card.innerHTML = `
        <div class="story-card-top">
            <span class="story-card-number">${story.number}</span>
            <span class="story-category">${story.category}</span>
        </div>
        <h3>${story.title}</h3>
        <p>${story.description}</p>
    `;

    storyContainer.appendChild(card);
});

/* DISPLAY ACHIEVEMENTS */
const achievementsContainer = document.getElementById("achievementsContainer");

achievements.forEach(achievement => {
    const item = document.createElement("article");
    item.className = "achievement-item reveal";

    item.innerHTML = `
        <span class="achievement-number">${achievement.number}</span>

        <div class="achievement-info">
            <h3>${achievement.title}</h3>
            <p>${achievement.description}</p>
        </div>

        <span class="achievement-year">${achievement.year}</span>
    `;

    achievementsContainer.appendChild(item);
});

/* MOBILE NAVIGATION */
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("show");

    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

/* ACTIVE NAVIGATION LINK */
const sections = document.querySelectorAll("main section[id]");

const activeSectionObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    },
    {
        threshold: 0.2,
        rootMargin: "-80px 0px -40% 0px"
    }
);

sections.forEach(section => {
    activeSectionObserver.observe(section);
});

/* SCROLL REVEAL ANIMATION */
const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

function activateRevealAnimations() {
    document.querySelectorAll(".reveal").forEach(element => {
        revealObserver.observe(element);
    });
}

activateRevealAnimations();

/* UPDATE FOOTER YEAR */
document.getElementById("year").textContent = new Date().getFullYear();

/* CLOSE MOBILE MENU WHEN CLICKING OUTSIDE */
document.addEventListener("click", event => {
    const clickedInsideMenu = navbar.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
        navbar.classList.remove("show");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

console.log("Marjorie's portfolio website is ready!");
