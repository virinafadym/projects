let subjects = {
    se: {
        1: ["Statistics and Probabilities","Discrete Mathematics","Digital Circuit","Intro To IS","Intro To CS"],
        2: ["Software Engineering","Operating System","Database Systems","Data Structures","Web Design","Computer Network","OOP"],
        3: ["AI","Software Process Engineering","Security and Cryptography","Mobile Application Development","Computer Graphics","Software Quality Assurance"],
        4: ["Game Programming","Digital Image Processing","Software Architecture Engineering","Formal Methods in Software Engineering"],
    },
    ai: {
        1: ["Intro to AI", "Programming", "Math"],
        2: ["Machine Learning", "Statistics"],
        3: ["Deep Learning", "Data Mining"],
        4: ["NLP", "Robotics"]
    },
    general: {
        1: ["Calculus","Basics Of Computer Science","Discrete Mathematics","Social Issues","Fundamentals Of IS","Intro To Database System"],
        2: ["OOP","Concepts Of Programming Languages","Data Structures","Stochastic Processes","Operation Research","Web Pages Programming"],
        3: ["Algorithms", "Database"],
        4: ["Networks", "OS"]
    }
};

let dept = document.getElementById("dept");
let year = document.getElementById("year");
let term = document.getElementById("term");
let subjectList = document.getElementById("subjectList");
let chosenList = document.getElementById("chosenList");

let selectedSubjects = [];

dept.onchange = loadSubjects;
year.onchange = loadSubjects;
term.onchange = loadSubjects;

function loadSubjects() {
    subjectList.innerHTML = "";
    let d = dept.value;
    let y = year.value;

    if (d === "else") {
        subjectList.innerHTML = `<option>Add your own subject from Study Plan Page.</option>`;
        return;
    }

    if (subjects[d] && subjects[d][y]) {
        subjects[d][y].forEach(sub => {
            let option = document.createElement("option");
            option.textContent = sub;
            subjectList.appendChild(option);
        });
    }
}

document.getElementById("addBtn").onclick = () => {
    let chosen = subjectList.value;
    if (chosen && !selectedSubjects.includes(chosen)) {
        selectedSubjects.push(chosen);
        let li = document.createElement("li");
        li.textContent = chosen;
        chosenList.appendChild(li);
    }
};

document.getElementById("saveBtn").onclick = () => {
    localStorage.setItem("studyPlan", JSON.stringify(selectedSubjects));
    window.location.href = "planner.html";
};
