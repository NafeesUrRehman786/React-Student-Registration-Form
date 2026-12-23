
import { useState } from 'react'
import FormInput from './FormInput'
import StudentDetails from './StudentDetails'
import '../css/RegistrationForm.css'

function RegistrationForm() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    gender: ''
  })

  const [errors, setErrors] = useState({})
  const [student, setStudent] = useState(null)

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
      setStudent({ ...form })

      setForm({
        name: '',
        email: '',
        phone: '',
        course: '',
        gender: ''
      })
    }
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
          Register Student
        </button>

      </form>

      {student && <StudentDetails student={student} />}

    </div>
  )
}

export default RegistrationForm
