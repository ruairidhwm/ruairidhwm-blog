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
          where I build software for GP practices. Before that I led product
          engineering at Feeld. I write about how AI changes what’s worth building
          and publish the results of my experiments with coding agents.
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
