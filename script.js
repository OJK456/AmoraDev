
const projects = [

    {
        name: "CYPET IT",
        description:
            "مشروع لعبة طورتها باستخدام Roblox Studio، مع أنظمة وتجارب تفاعلية مختلفة.",

        icon: "C",

        tags: [
            "Roblox",
            "Lua",
            "Game Dev"
        ],

        link: "#"
    },


    {
        name: "AnimeVerse",
        description:
            "موقع مستوحى من عالم الأنمي لمشاهدة واستكشاف المحتوى بتصميم حديث.",

        icon: "A",

        tags: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        link: "#"
    },


    {
        name: "Brainrot Game",
        description:
            "لعبة مستوحاة من ألعاب Brainrot، تحتوي على نظام جمع وشراء وتطوير ومناطق خاصة.",

        icon: "B",

        tags: [
            "Roblox",
            "Lua",
            "Game Systems"
        ],

        link: "#"
    },


    {
        name: "Game Launcher",
        description:
            "واجهة Launcher حديثة لتحميل وتشغيل الألعاب مع تصميم احترافي.",

        icon: "L",

        tags: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        link: "#"
    },


    {
        name: "Roblox Projects",
        description:
            "مجموعة من التجارب والأنظمة التي قمت بتطويرها داخل Roblox Studio.",

        icon: "R",

        tags: [
            "Roblox",
            "Lua"
        ],

        link: "#"
    },


    {
        name: "Game Experiments",
        description:
            "مجموعة من الأفكار والتجارب التي أعمل عليها لتطوير مهاراتي في صناعة الألعاب.",

        icon: "G",

        tags: [
            "Game Dev",
            "Godot",
            "Unity"
        ],

        link: "#"
    }

];


/* =========================================
   CREATE PROJECTS
   ========================================= */

const projectsContainer =
    document.getElementById("projectsContainer");


function displayProjects() {

    projectsContainer.innerHTML = "";

    projects.forEach(project => {

        const card = document.createElement("article");

        card.className = "project reveal";

        card.innerHTML = `

            <div class="project-image">
                ${project.icon}
            </div>

            <div class="project-content">

                <h3>
                    ${project.name}
                </h3>

                <p>
                    ${project.description}
                </p>

                <div class="tags">

                    ${project.tags.map(tag => `
                        <span class="tag">
                            ${tag}
                        </span>
                    `).join("")}

                </div>

                <a
                    href="${project.link}"
                    class="project-link"
                    target="_blank"
                >
                    مشاهدة المشروع →
                </a>

            </div>
        `;

        projectsContainer.appendChild(card);

    });

}

displayProjects();


/* =========================================
   MOBILE MENU
   ========================================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("active");

});


/* Close menu when clicking link */

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});


/* =========================================
   SCROLL REVEAL
   ========================================= */

function revealElements() {

    const elements =
        document.querySelectorAll(".reveal");

    elements.forEach(element => {

        const position =
            element.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if (position < windowHeight - 80) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealElements);

revealElements();


/* =========================================
   CURRENT YEAR
   ========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();

