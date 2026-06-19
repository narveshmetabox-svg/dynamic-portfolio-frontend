const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Dynamic Projects

const projectsContainer =
document.getElementById("projectsContainer");

async function loadProjects() {

    try {

        const response =
         await fetch("https://dynamic-portfolio-production.up.railway.app/api/projects");

        const projects =
        await response.json();

        projectsContainer.innerHTML = "";

        projects.forEach(project => {

            projectsContainer.innerHTML += `

                <div class="project-card">

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                </div>

            `;

        });

    }

    catch(error) {

        console.error(error);

    }

}

loadProjects();