
import { motion } from 'motion/react'
import './ResourceCard.css'

function ResourceCard({ resource, index = 0 }) {
  const categoryClass = resource.category.toLowerCase()

  return (
    <motion.article
      className="resource-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
    >
      <div className="resource-card-top">
        <span className={`resource-tag ${categoryClass}`}>
          {resource.course}
        </span>

        <span className="resource-category">
          {resource.category}
        </span>
      </div>

      <div className="resource-card-content">
        <h3>{resource.title}</h3>

        <p className="resource-author">
          {resource.author}
        </p>

        <p className="resource-description">
          {resource.description}
        </p>
      </div>

      <a
        className="resource-link"
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Explore resource <span aria-hidden="true">↗</span>
      </a>
    </motion.article>
  )
}

export default ResourceCard
