
import { motion } from 'motion/react'
import './Projects.css'

const projects = [
  {
    number: '01',
    title: 'F1 Finishing Position Prediction',
    category: 'MACHINE LEARNING',
    description:
      'An exploration of machine learning regression models to predict Formula 1 race finishing positions using grid positions and constructor data from 2018 onwards.',
    technologies: ['Python', 'Scikit-learn', 'PyTorch', 'Pandas'],
    models: [
      'Linear Regression',
      'K-Nearest Neighbours',
      'Decision Tree',
      'Random Forest',
      'Neural Network',
    ],
    result: 'Random Forest — Test R² ≈ 0.43',
    link: 'https://github.com/bleumino/F1-prediction',
    linkLabel: 'View on GitHub',
  },
]
const cardVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-container">
        <motion.div
          className="section-heading"
          iinitial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="section-eyebrow">02 / SELECTED WORK</span>
          <h2>Things I've <span>built.</span></h2>
          <p>
            A collection of projects, experiments and things I've
            explored along the way.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <div className="project-card-top">
                <span>{project.number} / PROJECT</span>
                <span>{project.category}</span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <h4>Models explored</h4>
              <ul className="project-models">
                {project.models.map((model) => (
                  <li key={model}>{model}</li>
                ))}
              </ul>

              <div className="project-result">
                {project.result}
              </div>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                className="project-link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                {project.linkLabel} <span>↗</span>
              </a>
            </motion.article>
            
          ))}
          
        </div>
      </div>
    </section>
  )
}

export default Projects
