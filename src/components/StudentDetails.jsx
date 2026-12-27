
import '../css/StudentDetails.css'

function StudentDetails({ student, onEdit, onDelete }) {

  return (
    <div className="student-details">

      <h2>Registration Successful!</h2>

      <div className="student-info">
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Phone:</strong> {student.phone}</p>
        <p><strong>Course:</strong> {student.course}</p>
        <p><strong>Gender:</strong> {student.gender}</p>
      </div>

      <button
        type="button"
        className="register-btn"
        onClick={() => onEdit(student)}
      >
        Edit Student
      </button>

      <button
        type="button"
        className="register-btn"
        onClick={() => onDelete(student.id)}
      >
        Delete Student
      </button>

    </div>
  )
}

export default StudentDetails
