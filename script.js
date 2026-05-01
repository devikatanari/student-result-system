let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    students.forEach((s, index) => {
        let total = s.m1 + s.m2 + s.m3;
        let percent = (total / 3).toFixed(2);

        let row = `
        <tr>
            <td>${s.name}</td>
            <td>${total}</td>
            <td>${percent}%</td>
            <td><button onclick="deleteStudent(${index})">Delete</button></td>
        </tr>
        `;

        table.innerHTML += row;
    });

    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    let name = document.getElementById("name").value;
    let m1 = +document.getElementById("marks1").value;
    let m2 = +document.getElementById("marks2").value;
    let m3 = +document.getElementById("marks3").value;

    if (!name || !m1 || !m2 || !m3) return;

    students.push({ name, m1, m2, m3 });

    displayStudents();
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}

displayStudents();
