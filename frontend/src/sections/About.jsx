
import { motion } from 'motion/react'
import './About.css'

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">05 / A LITTLE ABOUT ME</span>
          <h2>Curiosity drives <span>everything.</span></h2>
        </motion.div>

        <div className="about-layout">
          <motion.div
            className="about-main"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="about-lead">
              I'm an Information Technology student specialising in
              Machine Learning, with a curiosity that extends well
              beyond technology.
            </p>

            <p>
              I enjoy building things from scratch, understanding how
              systems work and exploring ideas through practical
              projects. Whether it's experimenting with machine
              learning, developing websites or learning something new,
              I'm always looking for opportunities to grow.
            </p>

            <p>
              Outside technology, I spend time learning languages,
              creating digital content and exploring creative interests.
              I believe curiosity and consistency are essential parts
              of learning.
            </p>
          </motion.div>

          <motion.aside
            className="about-details"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <span>BASED IN</span>
              <strong>Adelaide, Australia</strong>
            </div>

            <div>
              <span>STUDYING</span>
              <strong>Information Technology</strong>
            </div>

            <div>
              <span>FOCUS</span>
              <strong>Machine Learning & Technology</strong>
            </div>

            <div>
              <span>ALSO INTERESTED IN</span>
              <strong>Languages, creativity & content</strong>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}

export default About
