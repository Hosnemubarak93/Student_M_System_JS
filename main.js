 let students = [];
    let editIndex = -1;

    const studentForm = document.getElementById('studentForm');
    const studentList = document.getElementById('studentList');

    studentForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const age = document.getElementById('age').value;
      const grade = document.getElementById('grade').value;

      if (editIndex === -1) {
        students.push({ name, age, grade });
      } else {
        students[editIndex] = { name, age, grade };
        editIndex = -1;
      }

      studentForm.reset();
      displayStudents();
    });

    function displayStudents() {
      studentList.innerHTML = "";
      students.forEach((student, index) => {
        const row = `<tr>
          <td>${student.name}</td>
          <td>${student.age}</td>
          <td>${student.grade}</td>
          <td>
            <button class="edit" onclick="editStudent(${index})">Edit</button>
            <button class="delete" onclick="deleteStudent(${index})">Delete</button>
          </td>
        </tr>`;
        studentList.innerHTML += row;
      });
    }

    function editStudent(index) {
      document.getElementById('name').value = students[index].name;
      document.getElementById('age').value = students[index].age;
      document.getElementById('grade').value = students[index].grade;
      editIndex = index;
    }

    function deleteStudent(index) {
      students.splice(index, 1);
      displayStudents();
    }