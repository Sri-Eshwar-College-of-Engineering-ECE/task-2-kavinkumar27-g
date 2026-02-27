let courses = JSON.parse(localStorage.getItem("courses")) || [];
let students = JSON.parse(localStorage.getItem("students")) || [];
let instructors = JSON.parse(localStorage.getItem("instructors")) || [];
let currentRole = "";

function login() {
    const user = username.value;
    const pass = password.value;
    currentRole = role.value;

    if (user === "admin" && pass === "1234") {
        loginPage.style.display = "none";
        dashboard.style.display = "block";
        welcomeText.innerText = `Welcome ${user}! Role: ${currentRole}`;

        renderAll();
    } else {
        alert("Invalid Login! Use admin / 1234");
    }
}

function logout() {
    location.reload();
}

function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

function renderAll() {
    renderCourses();
    renderStudents();
    renderInstructors();
}

/* COURSES */
function addCourse() {
    if (currentRole !== "Admin") {
        alert("Only Admin can add courses");
        return;
    }

    if (!courseName.value || !courseInstructor.value) return;

    courses.push({
        name: courseName.value,
        instructor: courseInstructor.value
    });

    localStorage.setItem("courses", JSON.stringify(courses));
    courseName.value = "";
    courseInstructor.value = "";
    renderCourses();
}

function deleteCourse(index) {
    courses.splice(index, 1);
    localStorage.setItem("courses", JSON.stringify(courses));
    renderCourses();
}

function renderCourses() {
    courseTable.innerHTML = "";
    courses.forEach((c, i) => {
        courseTable.innerHTML += `
            <tr>
                <td>${c.name}</td>
                <td>${c.instructor}</td>
                <td>
                    <button onclick="deleteCourse(${i})">Delete</button>
                </td>
            </tr>`;
    });
    totalCourses.innerText = courses.length;
}

/* STUDENTS */
function addStudent() {
    if (currentRole !== "Admin") return;
    if (!studentName.value) return;

    students.push(studentName.value);
    localStorage.setItem("students", JSON.stringify(students));
    studentName.value = "";
    renderStudents();
}

function deleteStudent(i) {
    students.splice(i,1);
    localStorage.setItem("students", JSON.stringify(students));
    renderStudents();
}

function renderStudents() {
    studentList.innerHTML = "";
    students.forEach((s,i)=>{
        studentList.innerHTML += `
        <li>${s}
        <button onclick="deleteStudent(${i})">Delete</button>
        </li>`;
    });
    totalStudents.innerText = students.length;
}

/* INSTRUCTORS */
function addInstructor() {
    if (currentRole !== "Admin") return;
    if (!instructorName.value) return;

    instructors.push(instructorName.value);
    localStorage.setItem("instructors", JSON.stringify(instructors));
    instructorName.value = "";
    renderInstructors();
}

function deleteInstructor(i) {
    instructors.splice(i,1);
    localStorage.setItem("instructors", JSON.stringify(instructors));
    renderInstructors();
}

function renderInstructors() {
    instructorList.innerHTML = "";
    instructors.forEach((ins,i)=>{
        instructorList.innerHTML += `
        <li>${ins}
        <button onclick="deleteInstructor(${i})">Delete</button>
        </li>`;
    });
    totalInstructors.innerText = instructors.length;
}

/* THEME */
function toggleTheme() {
    document.body.classList.toggle("dark");
}