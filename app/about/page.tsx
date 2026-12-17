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
        <h2>At Anima</h2>
        <p>
          Anima was part of <a href="https://www.ycombinator.com/companies/anima">Y Combinator’s
          winter 2021 batch</a>. Today, more than 1,000 UK clinics use Anima to look
          after <a href="https://openai.com/index/anima/">over 14 million patients</a>.
        </p>
        <p>
          Our aim is for everyone to have a <a href="https://www.animahealth.com/company/careers/founder-letter">care
          plan tailored to them within 24 hours</a>. A consultant might mention a change to your medication halfway down
          the second page of a letter to your GP. We use AI to help the practice
          pick out what’s changed and what needs following up.
        </p>
        <h2>Before Anima</h2>
        <p>
          I studied law at the University of Edinburgh before moving into software
          engineering. I later joined Feeld as Lead Backend Engineer and went on
          to become Head of
          Product Engineering. I set the technical direction and led the teams
          building the dating app and backend services used by millions of people.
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
