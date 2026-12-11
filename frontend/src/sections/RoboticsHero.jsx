
import { motion } from 'motion/react'
import './RoboticsHero.css'

const studyAreas = [
  {
    name: 'Physics 1A',
    code: 'PHYS1101',
    url: 'https://handbook.flinders.edu.au/topics/2025/phys1101',
  },
  {
    name: 'Engineering Maths',
    code: 'ENGR2711',
    url: 'https://handbook.flinders.edu.au/topics/2025/engr2711',
  },
  {
    name: 'Electronics',
    code: 'ENGR1201',
    url: 'https://handbook.flinders.edu.au/topics/2025/engr1201',
  },
  {
    name: 'Signals and Systems',
    code: 'ENGR2722',
    url: 'https://handbook.flinders.edu.au/topics/2025/engr2722',
  },
  {
    name: 'Electronic Circuits',
    code: 'ENGR2731',
    url: 'https://handbook.flinders.edu.au/topics/2025/engr2731',
  },
  {
    name: 'Sensors and Actuators',
    code: 'ENGR2772',
    url: 'https://handbook.flinders.edu.au/topics/2025/engr2772',
  },
  {
    name: 'Robotic Systems',
    code: 'ENGR3771',
    url: 'https://handbook.flinders.edu.au/topics/2025/engr3771',
  },
  {
    name: 'Control Systems',
    code: 'ENGR3711',
    url: 'https://handbook.flinders.edu.au/topics/2025/engr3711',
  },
]

function RoboticsHero() {
  return (
    <section className="robotics-hero" id="home">
      <div className="robotics-hero-inner">
        <motion.div
          className="robotics-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">
            Independent Learning / Robotics Engineering
          </p>

          <h1>
            Exploring
            <span> Robotics Engineering.</span>
          </h1>

          <p className="robotics-lead">
            After discovering the rapid growth of physical AI, I decided
            to independently study robotics engineering and build the
            foundations needed to enter the field.
          </p>

          <p className="robotics-description">
            My learning roadmap is based on Flinders University's 2025
            Bachelor of Engineering (Robotics) (Honours) study plan.
            This page documents the resources I've used along the way.
          </p>

          <a href="#study-resources" className="robotics-hero-link">
            Explore study resources <span aria-hidden="true">↓</span>
          </a>
        </motion.div>

        <motion.div
          className="robotics-topics"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="section-label">Areas of study</p>

          <div className="robotics-topic-list">
            {studyAreas.map((area, index) => (
              <motion.a
                key={area.code}
                href={area.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + index * 0.07 }}
              >
                <span>{area.name}</span>
                <span className="robotics-topic-code">{area.code}</span>
                <span aria-hidden="true">↗</span>
              </motion.a>
            ))}
          </div>

          <p className="robotics-course-note">
            <strong>Course selection:</strong> These subjects are based on
            the 2025 Flinders University curriculum, the year I commenced
            my degree. I selected them to highlight the mathematics,
            physics, electronics, robotics and control systems knowledge
            relevant to robotics, presenting them as a focused,
            minor-like area of study within my broader degree.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default RoboticsHero
