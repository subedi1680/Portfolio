import { useState } from 'react'
import { Bookmark, Check, ChevronLeft, ChevronRight, Heart, Layers, MessageCircle, RotateCcw } from 'lucide-react'
import './previews.css'

const jobs = [
  { role: 'Frontend Developer', company: 'Phewa Studio', location: 'Pokhara', type: 'Full-time' },
  { role: 'Product Designer', company: 'Sajha Labs', location: 'Remote', type: 'Contract' },
  { role: 'React Developer', company: 'Seti Digital', location: 'Kathmandu', type: 'Part-time' },
]

function JobBoard() {
  const [index, setIndex] = useState(0)
  const [saved, setSaved] = useState([])
  const job = jobs[index]
  const bookmarked = saved.includes(job)

  function move(step) {
    setIndex((index + step + jobs.length) % jobs.length)
  }

  return (
    <div className="demo jobs">
      <div className="demo-card">
        <div className="demo-row">
          <span className="company"><Layers size={20} /></span>
          <strong>{job.company}</strong>
          <button aria-label="Save job" aria-pressed={bookmarked}
            onClick={() => setSaved(bookmarked ? saved.filter(item => item !== job) : [...saved, job])}>
            <Bookmark fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="vacancy" aria-live="polite">
          <strong>{job.role}</strong>
          {job.location} · {job.type}
        </div>
        <div className="demo-controls">
          <span>{bookmarked ? 'Saved' : `${index + 1} of ${jobs.length} jobs`}</span>
          <button aria-label="Previous job" onClick={() => move(-1)}><ChevronLeft /></button>
          <button aria-label="Next job" onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </div>
    </div>
  )
}

function Discussion() {
  const [liked, setLiked] = useState(false)
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="demo discussion">
      <div className="demo-card">
        <div className="demo-row">
          <span className="initials">MK</span>
          <strong>Maya K.</strong>
          <span>Travel</span>
        </div>
        <div className="question">Where’s your favorite spot to watch the sunrise in Pokhara?</div>
        <div className="demo-controls">
          <button aria-pressed={liked} aria-label="Like post" onClick={() => setLiked(!liked)}>
            <Heart fill={liked ? 'currentColor' : 'none'} /> {liked ? 13 : 12}
          </button>
          <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            <MessageCircle /> {expanded ? 'Hide replies' : '2 replies'}
          </button>
        </div>
        {expanded && (
          <div className="replies">
            <div><strong>Asha</strong> Sarangkot on a clear morning!</div>
            <div><strong>Hari</strong> The trail up to Kahun Danda.</div>
          </div>
        )}
      </div>
    </div>
  )
}

const candidates = ['Anita Rai', 'Nabin Shah']

function Ballot() {
  const [choice, setChoice] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="demo ballot">
      <div className="demo-card">
        <strong>Club representative</strong>
        {submitted ? (
          <div role="status">
            <div className="counts">
              {candidates.map((name, i) => {
                const count = (i === 0 ? 26 : 23) + Number(choice === name)
                return (
                  <div key={name}>
                    <span>{name}</span><span>{count} votes</span>
                    <progress max="50" value={count} aria-label={name} />
                  </div>
                )
              })}
            </div>
            <button onClick={() => { setChoice(null); setSubmitted(false) }}><RotateCcw /> Reset preview</button>
          </div>
        ) : (
          <>
            {candidates.map(name => (
              <label key={name}>
                <input type="radio" name="candidate" checked={choice === name} onChange={() => setChoice(name)} />
                {name}
              </label>
            ))}
            <button disabled={!choice} onClick={() => setSubmitted(true)}><Check /> Cast sample vote</button>
          </>
        )}
      </div>
    </div>
  )
}

const previews = { JobBridge: JobBoard, CHAUTARI: Discussion, eMATADAN: Ballot }

export default function ProjectPreview({ name }) {
  const Preview = previews[name]
  return (
    <div role="group" aria-label={`${name} interactive preview with sample data`}>
      <Preview />
    </div>
  )
}
