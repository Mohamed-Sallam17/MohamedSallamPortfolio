const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "WordPress", "WooCommerce", "Shopify", "Salla", "Zid", "Elementor", "ACF", "GSAP", "Git"]

function SkillsMarquee() {
  const row = [...skills, ...skills]
  return (
    <section className="overflow-hidden border-y border-white/10 py-8" id="skills" aria-label="Skills">
      <div className="skills-marquee flex w-max items-center gap-10 pr-10">
        {row.map((skill, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-4xl font-black uppercase tracking-tight text-white/85 md:text-6xl">
            {skill}
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#C9A227]" />
          </span>
        ))}
      </div>
    </section>
  )
}
export default SkillsMarquee
