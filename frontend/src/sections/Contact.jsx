
import { motion } from 'motion/react'
import './Contact.css'

const socials = [
  { name: 'GitHub', url: 'https://github.com/bleumino' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/nghia-tran-b59615331/' },
  { name: 'Instagram', url: 'https://www.instagram.com/bleumino1/' },
]

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-container">
        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">06 / GET IN TOUCH</span>

          <h2>Let's connect<span>.</span></h2>

          <p>
            Interested in technology, collaboration or simply
            exchanging ideas? Feel free to find me online.
          </p>

          <div className="social-links">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
              >
                {social.name}
                <span>↗</span>
              </a>
            ))}

            <a
  href="https://mastodon.social/@bleumino1"
  target="_blank"
  rel="me"
>
  Mastodon
</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
