
import { motion } from 'motion/react'
import './Experience.css'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
}

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-container">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.div
            className="section-heading"
            variants={itemVariants}
          >
            <span className="section-eyebrow">01 / EXPERIENCE</span>

            <h2>
              Learning by <span>building.</span>
            </h2>

            <p>
              Developing practical experience through university projects,
              independent study and experimentation.
            </p>
          </motion.div>

          <motion.div
            className="experience-card"
            variants={itemVariants}
          >
            <div className="experience-card-top">
              <span className="experience-label">CURRENT FOCUS</span>
              <span className="experience-period">2025 — PRESENT</span>
            </div>

            <h3>Developing Practical Experience</h3>

            <p>
              As an Information Technology student, I'm building my
              technical foundation through coursework, personal projects
              and independent learning. I enjoy exploring how things work,
              applying concepts in practice and developing projects from
              scratch.
            </p>

            <div className="experience-topics">
              <span>University projects</span>
              <span>Independent learning</span>
              <span>Personal projects</span>
              <span>Experimentation</span>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}

export default Experience
