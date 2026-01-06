// ================== DOM ELEMENTS ==================
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// ================== DATA STORAGE ==================
let students = [];

// ================== FORM SUBMIT ==================
studentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get input values
    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();

    // ================== VALIDATIONS ==================

    // Empty fields check
    if (!name || !id || !email || !contact) {
        alert("All fields are required.");
        return;
    }

    // Name: only characters
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
        alert("Student name should contain only characters.");
        return;
    }

    // Student ID: only numbers
    if (isNaN(id)) {
        alert("Student ID should contain only numbers.");
        return;
    }

    // Contact: numbers + minimum 10 digits
    if (isNaN(contact) || contact.length < 10) {
        alert("Contact number must be at least 10 digits and numeric.");
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // ================== ADD STUDENT ==================
    const student = {
        name,
        id,
        email,
        contact
    };

    students.push(student);

    saveToLocalStorage();
    displayStudents();
    studentForm.reset();
});

// ================== DISPLAY STUDENTS ==================
function displayStudents() {
    studentList.innerHTML = "";

    if (students.length === 0) {
        studentList.innerHTML = "<p>No students registered yet.</p>";
        return;
    }

    students.forEach((student, index) => {
        const div = document.createElement("div");
        div.style.border = "1px solid #ddd";
        div.style.padding = "10px";
        div.style.marginBottom = "10px";
        div.style.borderRadius = "5px";

        div.innerHTML = `
            <p><strong>Name:</strong> ${student.name}</p>
            <p><strong>ID:</strong> ${student.id}</p>
            <p><strong>Email:</strong> ${student.email}</p>
            <p><strong>Contact:</strong> ${student.contact}</p>
            <button onclick="editStudent(${index})">Edit</button>
            <button onclick="deleteStudent(${index})">Delete</button>
        `;

        studentList.appendChild(div);
    });

    applyScrollbar();
}

// ================== EDIT STUDENT ==================
function editStudent(index) {
    const student = students[index];

    document.getElementById("studentName").value = student.name;
    document.getElementById("studentId").value = student.id;
    document.getElementById("email").value = student.email;
    document.getElementById("contact").value = student.contact;

    students.splice(index, 1);
    saveToLocalStorage();
    displayStudents();
}

// ================== DELETE STUDENT ==================
function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this record?")) {
        students.splice(index, 1);
        saveToLocalStorage();
        displayStudents();
    }
}

// ================== LOCAL STORAGE ==================
function saveToLocalStorage() {
    localStorage.setItem("students", JSON.stringify(students));
}

function loadFromLocalStorage() {
    const data = localStorage.getItem("students");
    if (data) {
        students = JSON.parse(data);
        displayStudents();
    }
}

// ================== DYNAMIC SCROLLBAR ==================
function applyScrollbar() {
    if (students.length > 3) {
        studentList.style.maxHeight = "300px";
        studentList.style.overflowY = "auto";
    } else {
        studentList.style.maxHeight = "none";
        studentList.style.overflowY = "visible";
    }
}

// ================== LOAD DATA ON PAGE LOAD ==================
loadFromLocalStorage();