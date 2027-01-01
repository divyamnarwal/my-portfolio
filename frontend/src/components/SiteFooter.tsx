import { profile } from '../data'

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-page items-center px-gutter py-6">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  )
}
