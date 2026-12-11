
import { motion } from 'motion/react'
import './Hero.css'

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">

        <motion.div
          className="hero-intro"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span>PORTFOLIO / 2026—2027</span>
          <span>ADELAIDE, AUSTRALIA</span>
        </motion.div>

        <div className="hero-layout">
          <motion.div
            className="hero-main"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="hero-greeting">
              HELLO, I'M NGHIA
              <span className="hero-star"> ✳</span>
            </p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: 'easeOut' }}
            >
              <h1>
                Nghia Duc
                <br />
                <span>Tran.</span>
              </h1>
            </motion.div>

            <p className="hero-role">
              Information Technology Student
              <span> · </span>
              Machine Learning
            </p>

            <p className="hero-description">
              Exploring the intersection of technology, creativity
              and continuous learning. Interested in machine learning,
              artificial intelligence, robotics and the possibilities
              of technology.
            </p>

            <div className="hero-tags">
              <span>Machine Learning</span>
              <span>Artificial Intelligence</span>
              <span>Robotics</span>
              <span>Technology</span>
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="hero-button primary">
                Explore my work <span>↗</span>
              </a>

              <a href="#about" className="hero-button secondary">
                About me
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <span>✳ CURIOUS BY NATURE</span>
          <span>✦ ALWAYS LEARNING</span>
         <a href="#experience" className="hero-scroll">
            SCROLL TO EXPLORE <span>↓</span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero
