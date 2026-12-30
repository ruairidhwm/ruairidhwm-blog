import Link from 'next/link'
import { siteConfig } from 'app/site'

const description = 'Ruairidh Wynne-McCorry, Staff Engineer at Anima and previously Head of Product Engineering at Feeld. Based in Glasgow.'
export const metadata = {
  title: 'About',
  description,
  twitter: { card: 'summary_large_image', images: ['/og?section=About'] },
  openGraph: {
    title: siteConfig.authorName,
    description,
    type: 'profile',
    url: '/about',
    images: ['/og?section=About'],
  },
}

export default function About() {
  return (
    <section className="about">
      <h1 className="page-title">About me</h1>
      <div className="prose">
        <p>
          I’m Ruairidh Wynne-McCorry, a Staff Engineer at{' '}
          <a href="https://www.animahealth.com/company">Anima</a>. I work from
          Glasgow on the software GP practices use to look after patients and
          the tools our engineers use to build it.
        </p>
        <p>
          I studied law at the University of Edinburgh before moving into
          software engineering. I joined Feeld as Lead Backend Engineer and
          went on to become Head of Product Engineering. I led the teams
          building the dating app and backend services used by millions of
          people.
        </p>
        <h2>What I write about</h2>
        <p>
          Since going back to hands-on engineering, I’ve been struck by how
          often I get to make a product decision just by answering “How long
          would that take?”
        </p>
        <p>
          A colleague at Anima suggested we do something for Christmas the
          following year. The next morning I used Claude to build a working
          version of{' '}
          <Link href="/blog/spotify-wrapped-for-gp-practices">Spotify Wrapped for GP practices</Link>.
          I could spare a morning. I was less sure I could justify taking a
          minute of someone else’s day to tell them how many documents they’d
          filed.
        </p>
        <p>
          I also publish the code and results of my experiments with coding
          agents. I once{' '}
          <Link href="/blog/compressing-prompts-with-an-autoresearch-loop">cut 63% from five system prompts</Link>{' '}
          and all my tests still passed. Then I asked the model to open a
          GitHub issue. It was very happy to tell me it was about to.
        </p>
        <h2 id="contact">Get in touch</h2>
        <p>
          If you’re building something you’d like to talk about, or you’ve
          spotted a hole in one of my experiments, I’d love to hear from you.
          Email me at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or
          find me on <a href={siteConfig.linkedinUrl}>LinkedIn</a>.
        </p>
      </div>
    </section>
  )
}
