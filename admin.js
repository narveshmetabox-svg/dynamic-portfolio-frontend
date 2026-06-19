const API_URL = "https://dynamic-portfolio-production.up.railway.app/api/projects";

const form =
document.getElementById("projectForm");

const projectContainer =
document.getElementById("projectContainer");

loadProjects();

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const title =
    document.getElementById("title").value;

    const description =
    document.getElementById("description").value;

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title,
            description
        })

    });

    const data =
    await response.json();

    alert(data.message);

    form.reset();

    loadProjects();

});

async function loadProjects() {

    const response =
    await fetch(API_URL);

    const projects =
    await response.json();

    projectContainer.innerHTML = "";

    projects.forEach(project => {

        projectContainer.innerHTML += `

        <div class="project-item">

            <div>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

            </div>

            <div class="actions">

                <button
                onclick="editProject(${project.id},
                '${project.title}',
                '${project.description}')">

                <i class="fas fa-pen"></i>

                </button>

                <button
                class="delete-btn"
                onclick="deleteProject(${project.id})">

                <i class="fas fa-trash"></i>

                </button>

            </div>

        </div>

        `;

    });

}

async function deleteProject(id) {

    await fetch(`${API_URL}/${id}`, {

        method: "DELETE"

    });

    loadProjects();

}

async function editProject(
    id,
    oldTitle,
    oldDescription
) {

    const title =
    prompt(
        "Edit Project Title",
        oldTitle
    );

    const description =
    prompt(
        "Edit Project Description",
        oldDescription
    );

    if(!title || !description)
        return;

    const response =
    await fetch(`${API_URL}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title,
            description
        })

    });

    const data =
    await response.json();

    alert(data.message);

    loadProjects();

}