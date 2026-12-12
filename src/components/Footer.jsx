import { FaLinkedin, FaPhoneAlt } from "react-icons/fa"
import { FaGithub } from "react-icons/fa6"
import { IoLogoWhatsapp, IoMdMail } from "react-icons/io"

const contactLinks = [
  {
    label: "WhatsApp",
    href: "https://wa.me/201006830249?text=Hello%20Mohamed%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you.",
    Icon: IoLogoWhatsapp,
  },
  {
    label: "Email",
    href: "mailto:m.sallam1920@gmail.com",
    Icon: IoMdMail,
  },
  {
    label: "Phone",
    href: "tel:+201006830249",
    Icon: FaPhoneAlt,
  },
  {
    label: "GitHub",
    href: "https://github.com/Mohamed-Sallam17",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohamed-sallam-46b3b6237",
    Icon: FaLinkedin,
  },
]

function Footer() {
  return (
    <footer className="mt-20" id="contact" data-reveal>
      <div className="container">
        <div className="contact-me w-full mx-auto text-center">
          <span className="uppercase text-sm lg:text-lg text-(--primary) mb-4">Get in touch</span>
          <h2 className="text-2xl md:text-3xl lg:text-5xl mb-4">
            Let's Work
            <span className="text-(--primary)"> Together</span>
          </h2>
          <p className="text-(--text-muted) mx-auto text-[0.95rem] leading-relaxed">
            Have a store or website project in mind, or want to collaborate?<br />
            Feel free to reach out — I'm available for remote work.
          </p>
        </div>
        <div className="profiles flex items-center justify-center flex-wrap gap-4 mt-8">
          {contactLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex items-center gap-2 border-2 border-(--border) bg-(--surface) hover:border-(--primary) hover:bg-(--primary) hover:text-(--background) px-5 py-4 rounded-2xl"
            >
              <Icon className="text-2xl" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="copyright mt-8 h-[80px] flex items-center justify-center text-white bg-(--primary) dark:bg-black">
        <p>© {new Date().getFullYear()} Mohamed Sallam. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
