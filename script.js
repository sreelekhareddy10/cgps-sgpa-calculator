function addSubject() {
    const subjects = document.getElementById("subjects");

    const div = document.createElement("div");
    div.className = "subject";

    div.innerHTML = `
        <input type="text" placeholder="Subject name">
        <input type="number" placeholder="Credits">
        <input type="number" placeholder="Expected marks">
    `;

    subjects.appendChild(div);
}

function getGradePoint(marks) {
    if (marks >= 90) return 10;
    if (marks >= 80) return 9;
    if (marks >= 70) return 8;
    if (marks >= 60) return 7;
    if (marks >= 50) return 6;
    if (marks >= 40) return 5;
    return 0;
}

function calculateSGPA() {
    const subjects = document.querySelectorAll(".subject");

    let totalCredits = 0;
    let totalCreditPoints = 0;

    subjects.forEach(function(subject) {
        const inputs = subject.querySelectorAll("input");

        const credits = Number(inputs[1].value);
        const marks = Number(inputs[2].value);

        if (credits > 0 && marks >= 0) {
            const gradePoint = getGradePoint(marks);

            totalCredits += credits;
            totalCreditPoints += credits * gradePoint;
        }
    });

    if (totalCredits === 0) {
        document.getElementById("result").innerText = "0.00";
        return;
    }

    const sgpa = totalCreditPoints / totalCredits;

    document.getElementById("result").innerText = sgpa.toFixed(2);
}
function addSemester() {
    const semesters = document.getElementById("semesters");

    const div = document.createElement("div");
    div.className = "semester";

    div.innerHTML = `
        <input type="number" step="0.01" placeholder="Semester SGPA">
        <input type="number" placeholder="Semester Credits">
    `;

    semesters.appendChild(div);
}

function calculateCGPA() {
    const semesters = document.querySelectorAll(".semester");

    let totalCredits = 0;
    let totalCreditPoints = 0;

    semesters.forEach(function(semester) {
        const inputs = semester.querySelectorAll("input");

        const sgpa = Number(inputs[0].value);
        const credits = Number(inputs[1].value);

        if (sgpa >= 0 && credits > 0) {
            totalCreditPoints += sgpa * credits;
            totalCredits += credits;
        }
    });

    if (totalCredits === 0) {
        document.getElementById("cgpaResult").innerText = "0.00";
        return;
    }

    const cgpa = totalCreditPoints / totalCredits;

    document.getElementById("cgpaResult").innerText = cgpa.toFixed(2);
}
