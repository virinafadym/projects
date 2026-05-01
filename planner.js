let subjects = JSON.parse(localStorage.getItem("studyPlan")) || [];
let container = document.getElementById("plannerContainer");

subjects.forEach(sub => {
    let box = document.createElement("div");
    box.style.border = "1px solid #ccc";
    box.style.padding = "10px";
    box.style.margin = "10px 0";
    box.style.borderRadius = "8px";

    let title = document.createElement("h3");
    title.textContent = sub;
    box.appendChild(title);

    let hoursLabel = document.createElement("label");
    hoursLabel.textContent = "Hours (max 5): ";
    let hoursInput = document.createElement("input");
    hoursInput.type = "number";
    hoursInput.min = 0;
    hoursInput.max = 5;
    box.appendChild(hoursLabel);
    box.appendChild(hoursInput);

    box.appendChild(document.createElement("br"));
    box.appendChild(document.createElement("br"));

    let notesLabel = document.createElement("label");
    notesLabel.textContent = "Notes: ";
    let notesInput = document.createElement("textarea");
    notesInput.rows = 3;
    notesInput.cols = 40;
    box.appendChild(notesLabel);
    box.appendChild(notesInput);

    let openBtn = document.createElement("button");
    openBtn.textContent = "Open Study Plan";
    openBtn.className = "btn"; 
    openBtn.onclick = () => {
        let data = JSON.parse(localStorage.getItem("subjectDetails")) || {};
        data[sub] = {
            hours: parseInt(hoursInput.value) || 0,
            notes: notesInput.value.split('\n').filter(n => n.trim() !== "")
        };
        localStorage.setItem("subjectDetails", JSON.stringify(data));
        window.location.href = `studyplan.html?subject=${encodeURIComponent(sub)}`;
    };


    box.appendChild(document.createElement("br"));
    box.appendChild(document.createElement("br"));
    box.appendChild(openBtn);

    container.appendChild(box);
});
