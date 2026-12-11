
import { motion } from 'motion/react'
import './RoboticsContact.css'

const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/nghia-tran-b59615331/',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/bleumino',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/bleumino1/',
  },
  {
    name: 'Mastodon',
    url: 'https://mastodon.social/@bleumino1',
    rel: 'me noopener noreferrer',
  },
]

function RoboticsContact() {
  return (
    <section className="robotics-contact" id="contact">
      <motion.div
        className="robotics-contact-inner"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">03 / Get in Touch</p>

        <h2>Connect with Me</h2>

        <p className="robotics-contact-location">
          Based in Adelaide, Australia.
        </p>

        <div className="robotics-socials">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel={link.rel || 'noopener noreferrer'}
            >
              {link.name}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default RoboticsContact
