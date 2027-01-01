import { contact } from '../data'

const socialLinks = [
  { label: 'Email', href: `mailto:${contact.email}` },
  { label: 'GitHub', href: contact.github },
  { label: 'LinkedIn', href: contact.linkedin },
  { label: 'LeetCode', href: contact.leetcode },
] as const

interface SocialLinksProps {
  className?: string
}

export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <ul className={className}>
      {socialLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            className="relative inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-muted transition-colors after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-out hover:text-ink hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
