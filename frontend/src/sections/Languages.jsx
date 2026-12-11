
import { motion } from 'motion/react'
import './Languages.css'

const languages = [
  { name: 'Vietnamese', level: 'Native', category: 'Native language' },
  { name: 'English', level: 'Native / Bilingual', category: 'Fluent' },
  { name: 'French', level: 'B1', category: 'Intermediate' },
  { name: 'Japanese', level: 'A1', category: 'Beginner' },
  { name: 'Turkish', level: 'A1', category: 'Beginner' },
  { name: 'Spanish', level: 'A1', category: 'Beginner' },
]

function Languages() {
  return (
    <section className="languages-section" id="languages">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">A little about my languages</p>
          <h2>Languages</h2>
          <p>
            Languages I speak and languages I'm currently learning.
          </p>
        </motion.div>

        <div className="languages-grid">
          {languages.map((language, index) => (
            <motion.article
              className="language-card"
              key={language.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div>
                <h3>{language.name}</h3>
                <span>{language.category}</span>
              </div>
              <strong>{language.level}</strong>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Languages
