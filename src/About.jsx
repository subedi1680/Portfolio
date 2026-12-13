import { createElement } from 'react'
import { CodeXml, Database, GraduationCap, Layers, BriefcaseBusiness, BookOpen } from 'lucide-react'
import {
  SiReact, SiJavascript, SiHtml5, SiCss, SiMui, SiTailwindcss, SiNodedotjs, SiExpress,
  SiPhp, SiMongodb, SiMysql, SiGit, SiGithub,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const skills = [
  [CodeXml, 'Frontend', [
    [SiReact, 'React'], [SiJavascript, 'JavaScript'], [SiHtml5, 'HTML'],
    [SiCss, 'CSS'], [SiMui, 'Material UI'], [SiTailwindcss, 'Tailwind CSS'],
  ]],
  [Layers, 'Backend', [
    [SiNodedotjs, 'Node.js'], [SiExpress, 'Express'], [SiPhp, 'PHP'],
  ]],
  [Database, 'Data & tools', [
    [SiMongodb, 'MongoDB'], [SiMysql, 'MySQL'], [SiGit, 'Git'],
    [SiGithub, 'GitHub'], [VscVscode, 'VS Code'],
  ]],
]

const background = [
  ['Experience', BriefcaseBusiness, [
    ['Sep 2023 – Jun 2026', 'IELTS Invigilator · Part-time', 'IDP Education Nepal',
      'I checked candidate identities and test materials and supervised IELTS sessions in Pokhara.'],
  ]],
  ['Education', GraduationCap, [
    ['Mar 2021 – Mar 2026', 'Bachelor’s in Computer Engineering', 'Gandaki College of Engineering and Science',
      'I studied computer engineering in Pokhara. My team and I built CHAUTARI for community discussions, JobBridge for job searches, and eMATADAN for online voting.'],
  ]],
  ['Training', BookOpen, [
    ['2025', '10-day React workshop', 'ITSNP, Skill Shikhsya & YCA',
      'I built small apps with reusable components and practiced managing form input with React hooks.'],
  ]],
]

export default function About() {
  return <>
    <section id="about">
      <div className="bio">
        <h2>A little about me</h2>
        <p>I’m a computer engineering graduate from Pokhara. I like working on the details that make the next step obvious, like keeping a shortlist within reach or showing someone exactly how their vote changed the count.</p>
      </div>
      <div className="skills profile-grid wrap" role="group" aria-label="Technical skills">
        {skills.map(([Icon, title, tools]) => <article key={title}>
          <div className="profile-icon">{createElement(Icon, { size: 29, 'aria-hidden': true })}</div>
          <h3>{title}</h3>
          <ul>{tools.map(([Logo, name]) => <li key={name}>{createElement(Logo, { 'aria-hidden': true })}{name}</li>)}</ul>
        </article>)}
      </div>
    </section>
    <div className="profile-grid wrap" id="experience">
      {background.map(([heading, Icon, entries]) => (
        <section key={heading} aria-labelledby={heading + "-title"}>
          <div className="profile-icon">{createElement(Icon, { size: 29, 'aria-hidden': true })}</div>
          <h2 id={heading + "-title"}>{heading}</h2>
          <ol className="timeline">
            {entries.map(([period, title, place, detail]) => <li key={title}>
              <span className="period">{period}</span>
              <h3>{title}</h3>
              <strong>{place}</strong>
              <p>{detail}</p>
            </li>)}
          </ol>
        </section>
      ))}
    </div>
  </>
}
