let universityButton = document.getElementById("universityButton");
let departmentButton = document.getElementById("departmentButton");
let studentButton = document.getElementById("studentButton");

let information = document.getElementById("information");

universityButton.onclick = function() {
    information.textContent =
        "Asia-Pacific International University is located in Muak Lek, Saraburi, Thailand.";
};

departmentButton.onclick = function() {
    information.textContent =
        "The Information Technology Department teaches students about programming, computers, and web development.";
};

studentButton.onclick = function() {
    information.textContent =
        "Welcome, students! We wish you success in your studies.";
};
