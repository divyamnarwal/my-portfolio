import { profile, contact } from '../data'
export function ContactSection() {
  const labels: Record<string, string> = {
    github: 'GitHub',
    linkedin: 'LinkedIn',
    leetcode: 'LeetCode',
  }
  return (
    <section id="contact" className="border-t border-rule py-16">
      <h2 className="font-display text-title">Get in touch</h2>
      <p className="my-5">{profile.seeking}</p>
      <div className="flex flex-wrap gap-5 text-accent underline-offset-4 [&_a:hover]:underline">
        {Object.entries(contact).map(([k, v]) => (
          <a key={k} href={k === 'email' ? 'mailto:' + v : v}>
            {k === 'email' ? v : labels[k]} ↗
          </a>
        ))}
        <a href="#top">Back to top ↑</a>
      </div>
    </section>
  )
}
