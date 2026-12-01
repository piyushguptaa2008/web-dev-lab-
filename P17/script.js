const projects = [
    {
        name: "Portfolio Website",
        technology: "HTML & CSS",
        hours: 5,
        completed: true
    },
    {
        name: "FinWise",
        technology: "Python & AI",
        hours: 12,
        completed: true
    },
    {
        name: "Responsive Website",
        technology: "CSS",
        hours: 3,
        completed: true
    },
    {
        name: "Expense Tracker",
        technology: "JavaScript",
        hours: 6,
        completed: false
    }
];

const output = document.getElementById("output");

// Display using a loop
function displayProjects(data) {
    output.innerHTML = "";

    for (const project of data) {
        output.innerHTML += `
            <div class="card">
                <h2>${project.name}</h2>
                <p>Technology: ${project.technology}</p>
                <p>Hours: ${project.hours}</p>
                <p class="${project.completed ? "completed" : "pending"}">
                    ${project.completed ? "Completed" : "Pending"}
                </p>
            </div>
        `;
    }
}

function showAll() {
    displayProjects(projects);
}

// Filter method
function showCompleted() {
    const completed = projects.filter(p => p.completed);
    displayProjects(completed);
}

// Map method
function showNames() {
    const names = projects.map(p => p.name);

    output.innerHTML = names.map(name =>
        `<div class="card"><h3>${name}</h3></div>`
    ).join("");
}

// Reduce method
function showHours() {
    const total = projects.reduce(
        (sum, p) => sum + p.hours, 0
    );

    output.innerHTML = `
        <div class="card">
            <h2>Total Project Hours</h2>
            <p>${total} Hours</p>
        </div>
    `;
}

// Spread operator
function showSorted() {
    const sorted = [...projects].sort(
        (a, b) => a.hours - b.hours
    );

    displayProjects(sorted);
}

showAll();