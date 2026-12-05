
/* =========================================
   1. PERSONAL INFORMATION
========================================= */

const personalInfo = {
    name: "MARJORIE D. BUTALID",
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
   ADD MORE SKILLS BY COPYING AN OBJECT
========================================= */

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
   ADD MORE PROJECTS BY COPYING AN OBJECT
========================================= */

const projects = [
    {
        title: "ABOUT",
        category: "My Story",
        description:
            "I am Marjorie D. Butalid from Liloan, Cebu. " +
            "I completed my elementary and high school education " +
            "at Lataban Elementary School and Lataban National High School. " +
            "I am a hardworking and ambitious student who believes in " +
            "continuous learning, personal development, and creating a better future.",
        icon: "</>",
        image: "",
        link: "#"
    },
    {
        title: "PURPOSE",
        category: "My Goals",
        description:
            "My biggest dream is to become a successful and financially " +
            "independent woman. I aspire to build my career in Japan, " +
            "experience living in a different country, support my parents, " +
            "and create a comfortable and meaningful life through my own hard work.",
        icon: "✧",
        image: "",
        link: "#"
    },
    {
        title: "PASSION",
        category: "My Interests",
        description:
            "I enjoy skating, motorcycle riding, yoga, jogging, playing " +
            "online games, and exploring new activities. I also enjoy editing " +
            "and DIY projects. I love learning things I haven't experienced " +
            "before because every new skill gives me an opportunity to grow.",
        icon: "{ }",
        image: "",
        link: "#"
    }
];


/* =========================================
   4. MY ACHIEVEMENTS
   ADD MORE ACHIEVEMENTS BY COPYING AN OBJECT
========================================= */

const achievements = [
    {
        icon: "🏆",
        title: "First District-Level Competition Representative",
        description:
            "Represented my school in a district-level competition " +
            "against students from other schools.",
        year: "2020–2021"
    },
    {
        icon: "✧",
        title: "ALS Skills Training Participation",
        description:
            "Participated in Reflexology and Pastry training " +
            "to develop practical and technical skills.",
        year: "2020–2021"
    },
    {
        icon: "🎓",
        title: "Academic Achievement – With Honors",
        description:
            "Recognized for academic performance and dedication " +
            "during my Senior High School years.",
        year: "2023–2024"
    }
];


/* =========================================
   5. DISPLAY SKILLS
========================================= */

const skillsContainer =
    document.getElementById("skillsContainer");

if (skillsContainer) {
    skillsContainer.innerHTML = skills.map(skill => `
        <div class="skill-card reveal">
            <div class="skill-icon">${skill.icon}</div>
            <h3>${skill.name}</h3>
            <p>${skill.description}</p>
        </div>
    `).join("");
}


/* =========================================
   6. DISPLAY PROJECTS
========================================= */

const projectsContainer =
    document.getElementById("projectsContainer");

if (projectsContainer) {
    projectsContainer.innerHTML = projects.map(project => `
        <article class="project-card reveal">

            <div class="project-image">
                ${
                    project.image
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

                <a href="${project.link}" class="project-link">
                    Learn More ↗
                </a>

            </div>

        </article>
    `).join("");
}


/* =========================================
   7. DISPLAY ACHIEVEMENTS
========================================= */

const achievementsContainer =
    document.getElementById("achievementsContainer");

if (achievementsContainer) {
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
}


/* =========================================
   8. UPDATE PERSONAL INFORMATION
========================================= */

// Update the Home section name.

const heroHeading = document.querySelector(".hero h1");

if (heroHeading) {
    heroHeading.innerHTML =
        `Hello, I'm <span>${personalInfo.name}</span>`;
}


// Update the About section introduction.

const aboutParagraphs =
    document.querySelectorAll(".about-content p");

aboutParagraphs.forEach(paragraph => {
    paragraph.textContent = paragraph.textContent.replace(
        "YOUR NAME",
        personalInfo.name
    );
});


// Update the About section name detail.

document.querySelectorAll(".about-details p").forEach(detail => {
    detail.innerHTML = detail.innerHTML.replace(
        "YOUR NAME",
        personalInfo.name
    );
});


// Update email addresses and email links.

document.querySelectorAll(".contact-details p").forEach(detail => {
    if (detail.textContent.toLowerCase().includes("email:")) {
        detail.innerHTML =
            `<strong>Email:</strong> ${personalInfo.email}`;
    }
});

document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.href = `mailto:${personalInfo.email}`;
});


// Update the website title.

document.title = `${personalInfo.name} | My Portfolio`;


/* =========================================
   9. MOBILE NAVIGATION
========================================= */

const menuToggle =
    document.getElementById("menu-toggle");

const navbar =
    document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("show");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen.toString()
        );

    });


    // Close the menu after clicking a navigation link.

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("show");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =========================================
   10. SCROLL REVEAL ANIMATION
========================================= */

// Add reveal animation styles.

const revealStyles = document.createElement("style");

revealStyles.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(25px);
        transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
        .reveal {
            opacity: 1;
            transform: none;
            transition: none;
        }
    }
`;

document.head.appendChild(revealStyles);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    document.querySelectorAll(".reveal").forEach(element => {
        revealObserver.observe(element);
    });

} else {

    document.querySelectorAll(".reveal").forEach(element => {
        element.classList.add("visible");
    });

}


/* =========================================
   11. ACTIVE NAVIGATION
========================================= */

const navigationLinks =
    document.querySelectorAll(".navbar a");

const pageSections =
    document.querySelectorAll("section[id]");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(link => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            `#${entry.target.id}`
                        ) {
                            link.classList.add("active");
                        }

                    });

                }

            });

        },
        {
            threshold: 0.35
        }
    );


    pageSections.forEach(section => {
        sectionObserver.observe(section);
    });

}


/* =========================================
   12. AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement =
    document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   13. SMOOTH BACK TO TOP
========================================= */

document.querySelectorAll('a[href="#home"]').forEach(link => {

    link.addEventListener("click", () => {

        if (navbar) {
            navbar.classList.remove("show");
        }

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

});


/* =========================================
   14. CONSOLE MESSAGE
========================================= */

console.log(
    `Welcome to ${personalInfo.name}'s portfolio!`
);
