function showCourses(){
fetch("https://course-registration-system-1-42uf.onrender.com/courses") //API endpoint
  .then((response) => response.json())
  .then((courses) =>{
    const dataTable = document.getElementById("coursetable");
    courses.forEach(course => {
      var row = `<tr>
      <td>${course.courseId}</td>
      <td>${course.courseName}</td>
      <td>${course.trainer}</td>
      <td>${course.durationInWeeks}</td>
      </tr>`

      dataTable.innerHTML += row;
    });
  });
}

function showEnrolledStudents(){
fetch("https://course-registration-system-1-42uf.onrender.com/courses") //API endpoint
    .then((response) => response.json()) //http repsonse into json object
    .then((students) =>{
      const dataTable = document.getElementById("enrolledtable");
      students.forEach(student => {
        var row = `<tr>
        <td>${student.name}</td>
        <td>${student.emailId}</td>
        <td>${student.courseName}</td>
        </tr>`

        dataTable.innerHTML += row;
      });
    });
}
