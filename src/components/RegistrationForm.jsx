
import { useState, useEffect } from 'react'
import FormInput from './FormInput'
import StudentDetails from './StudentDetails'
import '../css/RegistrationForm.css'

function RegistrationForm() {

  const initialForm = {
    name: '',
    email: '',
    phone: '',
    course: '',
    gender: ''
  }

  // Load students from LocalStorage
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('students')
    return savedStudents ? JSON.parse(savedStudents) : []
  })

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isEditing, setIsEditing] = useState(false)
  const [editId, setEditId] = useState(null)

  // Save students whenever students state changes
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm({
      ...form,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = {}

    Object.keys(form).forEach((field) => {
      if (!form[field].trim()) {
        newErrors[field] = `${field} is required`
      }
    })

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (form.phone && !/^[0-9+\-\s]{7,15}$/.test(form.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {

      if (isEditing) {
        // Update existing student
        setStudents(students.map((student) =>
          student.id === editId
            ? { ...form, id: editId }
            : student
        ))

      } else {
        // Add new student
        const newStudent = {
          ...form,
          id: Date.now()
        }

        setStudents([...students, newStudent])
      }

      setForm(initialForm)
      setIsEditing(false)
      setEditId(null)
      setErrors({})
    }
  }

  // Edit student
  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course,
      gender: student.gender
    })

    setIsEditing(true)
    setEditId(student.id)
    setErrors({})
  }

  // Delete student
  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id))

    if (editId === id) {
      handleCancel()
    }
  }

  // Cancel editing
  const handleCancel = () => {
    setForm(initialForm)
    setIsEditing(false)
    setEditId(null)
    setErrors({})
  }

  return (
    <div className="registration-container">

      <div className="registration-header">
        <h1>Student Registration</h1>
        <p>Register yourself for your preferred course</p>
      </div>

      <form onSubmit={handleSubmit}>

        <FormInput
          label="Full Name"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your full name"
        />
        {errors.name && <p className="error-message">{errors.name}</p>}

        <FormInput
          label="Email Address"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />
        {errors.email && <p className="error-message">{errors.email}</p>}

        <FormInput
          label="Phone Number"
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
        />
        {errors.phone && <p className="error-message">{errors.phone}</p>}

        <div className="form-group">
          <label htmlFor="course">Select Course</label>

          <select
            id="course"
            name="course"
            value={form.course}
            onChange={handleChange}
          >
            <option value="">Choose a course</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Science">Data Science</option>
            <option value="Software Engineering">Software Engineering</option>
          </select>

          {errors.course && <p className="error-message">{errors.course}</p>}
        </div>

        <div className="form-group">
          <label>Gender</label>

          <div className="gender-options">

            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={form.gender === 'Male'}
                onChange={handleChange}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={form.gender === 'Female'}
                onChange={handleChange}
              />
              Female
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Other"
                checked={form.gender === 'Other'}
                onChange={handleChange}
              />
              Other
            </label>

          </div>

          {errors.gender && <p className="error-message">{errors.gender}</p>}
        </div>

        <button type="submit" className="register-btn">
          {isEditing ? 'Update Student' : 'Register Student'}
        </button>

        {isEditing && (
          <button
            type="button"
            className="register-btn"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}

      </form>

      {students.length > 0 && (
        <div className="students-list">
          {students.map((student) => (
            <StudentDetails
              key={student.id}
              student={student}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

    </div>
  )
}

export default RegistrationForm
