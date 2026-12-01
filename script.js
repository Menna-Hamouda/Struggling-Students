

const students = [
    {
        name: "منه حموده زكريا وهبه محمد",
        id: 2300539,
        average: 95
    }
];

const studentForm = document.getElementById("studentForm");

const studentNameInput = document.getElementById("studentName");

const studentIdInput = document.getElementById("studentId");

const studentAverageInput =
    document.getElementById("studentAverage");

const studentsTable = document.getElementById("studentsTable");

const strugglingTable =
    document.getElementById("strugglingTable");

const finalAverageElement =
    document.getElementById("finalAverage");

const message = document.getElementById("message");

const MIN_STRUGGLING = 40;
const MAX_STRUGGLING = 49;
const GRACE_MARKS = 5;
const MAX_FINAL_AVERAGE = 50;

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentNameInput.value.trim();
    const id = Number(studentIdInput.value);
    const average = Number(studentAverageInput.value);

    if (
        name === "" ||
        !Number.isInteger(id) ||
        id <= 0 ||
        !Number.isFinite(average) ||
        average < 0 ||
        average > 100
    ) {
        showMessage("من فضلك أدخل بيانات صحيحة.", "error");
        return;
    }

    const studentExists = students.some(
        student => student.id === id
    );

    if (studentExists) {
        showMessage("رقم الطالب موجود بالفعل!", "error");
        return;
    }

    students.push({
        name: name,
        id: id,
        average: average
    });

    displayStudents();
    analyzeStrugglingStudents();

    showMessage("تمت إضافة الطالب بنجاح.", "success");

    studentForm.reset();
});

function displayStudents() {

    studentsTable.innerHTML = "";

    students.forEach(function(student) {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const averageCell = document.createElement("td");
        averageCell.textContent = student.average;

        row.append(nameCell, idCell, averageCell);

        studentsTable.appendChild(row);
    });
}

function analyzeStrugglingStudents() {

    const strugglingStudents = students.filter(
        student =>
            student.average >= MIN_STRUGGLING &&
            student.average <= MAX_STRUGGLING
    );

    const upgradedStudents = strugglingStudents.map(
        student => {

            const newAverage = Math.min(
                student.average + GRACE_MARKS,
                MAX_FINAL_AVERAGE
            );

            return {
                name: student.name,
                id: student.id,
                originalAverage: student.average,
                graceMarks: newAverage - student.average,
                newAverage: newAverage
            };
        }
    );

    displayStrugglingStudents(upgradedStudents);

    const totalUpgraded = upgradedStudents.reduce(
        (sum, student) => sum + student.newAverage,
        0
    );

    if (upgradedStudents.length > 0) {

        const upgradedAverage =
            totalUpgraded / upgradedStudents.length;

        finalAverageElement.textContent =
            upgradedAverage.toFixed(2);

    } else {

        finalAverageElement.textContent =
            "لا يوجد طلاب متعثرون";
    }
}

function displayStrugglingStudents(studentsList) {

    strugglingTable.innerHTML = "";

    studentsList.forEach(function(student) {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const originalCell = document.createElement("td");
        originalCell.textContent = student.originalAverage;

        const graceCell = document.createElement("td");
        graceCell.textContent = student.graceMarks;

        const newAverageCell = document.createElement("td");
        newAverageCell.textContent = student.newAverage;

        row.append(
            nameCell,
            idCell,
            originalCell,
            graceCell,
            newAverageCell
        );

        strugglingTable.appendChild(row);
    });
}

function showMessage(text, type) {

    message.textContent = text;

    message.className = type;
}