import Link from 'next/link'
import { BlogPosts } from 'app/components/posts'
import { siteConfig } from 'app/site'

export default function Page() {
  return (
    <section>
      <header className="intro">
        <h1 className="page-title">{siteConfig.authorName}</h1>
        <p className="pronunciation">Ruairidh is pronounced “Roo-ree”.</p>
        <p className="lede">
          I’m a Staff Engineer at <a href="https://www.animahealth.com/company">Anima</a>,
          where I build software for GP practices. I used to lead product
          engineering at Feeld.
        </p>
        <p className="lede">
          I write about what’s worth building when a week’s work can take a
          morning. I also run experiments with coding agents. Quite often I
          end up debugging the experiment.
        </p>
        <p className="profile-links">
          <Link href="/about">About me →</Link>
          <a href={`mailto:${siteConfig.email}`}>Email</a>
          <a href={siteConfig.linkedinUrl}>LinkedIn ↗</a>
          <a href={siteConfig.githubUrl}>GitHub ↗</a>
        </p>
      </header>
      <div className="section-line">
        <h2>Recent writing</h2>
        <Link href="/blog">All posts →</Link>
      </div>
      <BlogPosts limit={3} />
      <div className="section-line"><h2>Projects</h2></div>
      <ul className="projects">
        <li>
          <a href="https://github.com/ruairidhwm/halftrace">halftrace ↗</a>
          <p>I built halftrace to see exactly when an agent stopped following an instruction.</p>
        </li>
        <li>
          <a href="https://github.com/ruairidhwm/prompt-compress">prompt-compress ↗</a>
          <p>The code and test cases I used to check what broke when I shortened five system prompts.</p>
        </li>
      </ul>
    </section>
  )
}
