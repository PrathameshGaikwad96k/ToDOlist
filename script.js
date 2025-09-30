
var selectedRow = null;

// show alerts
function showAlerts(message, className) {
    const div = document.createElement("div");
    div.className = `alert alert-${className}`;
    div.appendChild(document.createTextNode(message));
    const container = document.querySelector(".container");
    const main = document.querySelector(".main");
    container.insertBefore(div, main);
    setTimeout(() => document.querySelector(".alert").remove(), 3000);
}

// clear fields
function clearFields() {
    document.querySelector("#name").value = "";
    document.querySelector("#role").value = "";
    document.querySelector("#sid").value = "";
}

// get students from localStorage
function getStudents() {
    let students;
    if (localStorage.getItem("students") === null) {
        students = [];
    } else {
        students = JSON.parse(localStorage.getItem("students"));
    }
    return students;
}

//It will save to localStorage
function saveStudents(students) {
    localStorage.setItem("students", JSON.stringify(students));
}

// render table rows
function renderStudents() {
    const list = document.querySelector("#student-list");
    list.innerHTML = "";
    const students = getStudents();

    students.forEach((student) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td class="${student.completed ? "completed" : ""}">${student.name}</td>
            <td class="${student.completed ? "completed" : ""}">${student.role}</td>
            <td class="${student.completed ? "completed" : ""}">${student.sid}</td>
            <td>
                <a href="#" class="btn btn-success btn-sm complete">Complete</a>
                <a href="#" class="btn btn-warning btn-sm edit">Edit</a>
                <a href="#" class="btn btn-danger btn-sm delete">Delete</a>
            </td>
        `;
        list.appendChild(row);
    });
}

// load students on page load
document.addEventListener("DOMContentLoaded", renderStudents);

// add or edit data
document.querySelector("#student-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.querySelector("#name").value;
    const role = document.querySelector("#role").value;
    const sid = document.querySelector("#sid").value;

    if (name === "" || role === "" || sid === "") {
        showAlerts("Please fill in all fields", "danger");
    } else {
        let students = getStudents();

        if (selectedRow == null) {
            // add new student
            students.push({ name, role, sid, completed: false });
            saveStudents(students);
            showAlerts("Student Data Added", "success");
        } else {
            // edit existing student
            const rowIndex = Array.from(selectedRow.parentElement.children).indexOf(selectedRow);
            students[rowIndex].name = name;
            students[rowIndex].role = role;
            students[rowIndex].sid = sid;
            saveStudents(students);
            showAlerts("Student Data Edited", "info");
            selectedRow = null;
        }

        renderStudents();
        clearFields();
    }
});

//for edit data
document.querySelector("#student-list").addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("edit")) {
        selectedRow = target.parentElement.parentElement;
        document.querySelector("#name").value = selectedRow.children[0].textContent;
        document.querySelector("#role").value = selectedRow.children[1].textContent;
        document.querySelector("#sid").value = selectedRow.children[2].textContent;
    }
});

// for delete data
document.querySelector("#student-list").addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("delete")) {
        let students = getStudents();
        const row = target.parentElement.parentElement;
        const rowIndex = Array.from(row.parentElement.children).indexOf(row);
        students.splice(rowIndex, 1);
        saveStudents(students);
        renderStudents();
        showAlerts("Student Data Deleted", "danger");
    }
});

// for complete data
document.querySelector("#student-list").addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("complete")) {
        let students = getStudents();
        const row = target.parentElement.parentElement;
        const rowIndex = Array.from(row.parentElement.children).indexOf(row);

        // toggle completed status
        students[rowIndex].completed = !students[rowIndex].completed;
        saveStudents(students);
        renderStudents();
        showAlerts("Task status updated", "success");
    }
});