// جلب اسم المادة من الرابط
const params = new URLSearchParams(window.location.search);
const subject = params.get("subject");

// عرض اسم المادة
const subjectTitle = document.getElementById("subjectTitle");
if (subjectTitle && subject) {
    subjectTitle.textContent = subject;
}

// جلب البيانات من localStorage
let data = JSON.parse(localStorage.getItem("subjectDetails")) || {};
let notes = data[subject]?.notes || [];
let notesStatus = data[subject]?.notesStatus || [];
let notesList = document.getElementById("notesList");

// بناء الـ checklist
notesList.innerHTML = ""; // تفريغ القايمة قبل البناء

notes.forEach((note, i) => {
    // انشاء عنصر li
    const li = document.createElement("li");

    // انشاء checkbox
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = notesStatus[i] || false;
    cb.dataset.idx = i;
    li.appendChild(cb);

    // اضافة نص النوت
    const span = document.createElement("span");
    span.textContent = " " + note;
    li.appendChild(span);

    // انشاء زر Timer لكل note
    const timerBtn = document.createElement("button");
    timerBtn.className = "timer-btn";
    timerBtn.textContent = "⏱️ Timer";

    // ستايل الزر
    timerBtn.style.cssText = `
        margin-left: 12px;
        padding: 6px 12px;
        background: linear-gradient(135deg, rgba(67, 97, 238, 0.3), rgba(63, 55, 201, 0.3));
        color: white;
        border: 2px solid rgba(67, 97, 238, 0.3);
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.9rem;
        font-weight: 600;
        transition: all 0.3s ease;
    `;

    // hover effect
    timerBtn.onmouseover = () => {
        timerBtn.style.background = "linear-gradient(135deg, rgba(67, 97, 238, 0.4), rgba(63, 55, 201, 0.4))";
        timerBtn.style.borderColor = "#4cc9f0";
        timerBtn.style.transform = "translateY(-2px)";
    };
    timerBtn.onmouseout = () => {
        timerBtn.style.background = "linear-gradient(135deg, rgba(67, 97, 238, 0.3), rgba(63, 55, 201, 0.3))";
        timerBtn.style.borderColor = "rgba(67, 97, 238, 0.3)";
        timerBtn.style.transform = "translateY(0)";
    };

    // عند الضغط على الزر، يفتح صفحة Timer مع تمرير اسم المادة
    timerBtn.onclick = () => {
        window.location.href = "countdown.html?subject=" + encodeURIComponent(subject);
    };

    li.appendChild(timerBtn);
    notesList.appendChild(li);
});

// حفظ حالة checkboxes
notesList.addEventListener("change", function(e) {
    if (e.target && e.target.type === "checkbox") {
        const idx = parseInt(e.target.dataset.idx);
        if (!data[subject].notesStatus) data[subject].notesStatus = [];
        data[subject].notesStatus[idx] = e.target.checked;
        localStorage.setItem("subjectDetails", JSON.stringify(data));
    }
});
