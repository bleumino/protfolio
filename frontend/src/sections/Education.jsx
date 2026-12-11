
import { motion } from 'motion/react'
import './Education.css'

const courses = [
  {
    name: 'British Airways — Data Science Job Simulation',
    provider: 'Forage',
    date: 'November 2026',
    status: 'Completed',
    description:
      'Completed practical tasks involving customer review analysis and predictive modelling of buying behaviour.',
  },
  {
    name: 'Machine Learning for Beginners',
    provider: 'Kylie Ying',
    date: 'Online learning',
    status: 'Coursework',
  },
  {
    name: 'NumPy',
    provider: 'Codédex',
    date: 'Online learning',
    status: 'Completed',
  },
  {
    name: 'Introduction to PyTorch and Neural Networks',
    provider: 'Codecademy',
    date: 'Online learning',
    status: 'Coursework',
  },
  {
    name: 'PyTorch for Classification',
    provider: 'Codecademy',
    date: 'Online learning',
    status: 'Coursework',
  },
]

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">04 / EDUCATION</span>
          <h2>Always <span>learning.</span></h2>
          <p>
            My academic journey and additional learning experiences.
          </p>
        </motion.div>

        <motion.article
          className="degree-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="degree-top">
            <span>UNDERGRADUATE DEGREE</span>
            <span>2025 — PRESENT</span>
          </div>

          <h3>Bachelor of Information Technology</h3>
          <p className="degree-specialisation">
            Specialisation in Machine Learning
          </p>
          <p className="degree-institution">Flinders University · South Australia</p>
        </motion.article>

        <h3 className="courses-heading">Additional learning</h3>

        <div className="courses-list">
          {courses.map((course, index) => (
            <motion.article
              className="course-item"
              key={course.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div>
                <h4>{course.name}</h4>
                <p>{course.provider} · {course.date}</p>
                {course.description && <p>{course.description}</p>}
              </div>
              <span className="course-status">{course.status}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
