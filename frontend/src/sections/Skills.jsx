
import { motion } from 'motion/react'
import './Skills.css'

const skillGroups = [
  {
    title: 'Programming',
    skills: [
      { name: 'Python', level: 'Competent' },
      { name: 'JavaScript', level: 'Basic' },
      { name: 'C++', level: 'Competent' },
      { name: 'SQL', level: 'Competent' },
    ],
  },
  {
    title: 'Machine Learning',
    skills: [
      { name: 'Scikit-learn', level: 'Competent' },
      { name: 'PyTorch', level: 'Basic – Intermediate' },
      { name: 'Pandas', level: 'Working knowledge' },
      { name: 'NumPy', level: 'Working knowledge' },
    ],
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML', level: 'Intermediate' },
      { name: 'CSS', level: 'Basic' },
      { name: 'React', level: 'Learning' },
    ],
  },
]

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">03 / TECHNICAL SKILLS</span>
          <h2>Tools of the <span>trade.</span></h2>
          <p>
            Technologies and tools I've explored through coursework,
            projects and independent learning.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.article
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <span>{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
