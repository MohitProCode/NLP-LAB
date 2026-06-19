import { Link } from 'react-router-dom'
import labs from '../data/labs.json'

const colorMap = {
  blue:   'bg-blue-50 border-blue-200 hover:border-blue-400 text-blue-700',
  green:  'bg-green-50 border-green-200 hover:border-green-400 text-green-700',
  yellow: 'bg-yellow-50 border-yellow-200 hover:border-yellow-400 text-yellow-700',
  purple: 'bg-purple-50 border-purple-200 hover:border-purple-400 text-purple-700',
  orange: 'bg-orange-50 border-orange-200 hover:border-orange-400 text-orange-700',
  pink:   'bg-pink-50 border-pink-200 hover:border-pink-400 text-pink-700',
  red:    'bg-red-50 border-red-200 hover:border-red-400 text-red-700',
  teal:   'bg-teal-50 border-teal-200 hover:border-teal-400 text-teal-700',
  indigo: 'bg-indigo-50 border-indigo-200 hover:border-indigo-400 text-indigo-700',
  cyan:   'bg-cyan-50 border-cyan-200 hover:border-cyan-400 text-cyan-700',
  emerald:'bg-emerald-50 border-emerald-200 hover:border-emerald-400 text-emerald-700',
  violet: 'bg-violet-50 border-violet-200 hover:border-violet-400 text-violet-700',
  amber:  'bg-amber-50 border-amber-200 hover:border-amber-400 text-amber-700',
  rose:   'bg-rose-50 border-rose-200 hover:border-rose-400 text-rose-700',
  lime:   'bg-lime-50 border-lime-200 hover:border-lime-400 text-lime-700',
  sky:    'bg-sky-50 border-sky-200 hover:border-sky-400 text-sky-700',
}

const badgeMap = {
  blue:'bg-blue-100 text-blue-600', green:'bg-green-100 text-green-600',
  yellow:'bg-yellow-100 text-yellow-600', purple:'bg-purple-100 text-purple-600',
  orange:'bg-orange-100 text-orange-600', pink:'bg-pink-100 text-pink-600',
  red:'bg-red-100 text-red-600', teal:'bg-teal-100 text-teal-600',
  indigo:'bg-indigo-100 text-indigo-600', cyan:'bg-cyan-100 text-cyan-600',
  emerald:'bg-emerald-100 text-emerald-600', violet:'bg-violet-100 text-violet-600',
  amber:'bg-amber-100 text-amber-600', rose:'bg-rose-100 text-rose-600',
  lime:'bg-lime-100 text-lime-600', sky:'bg-sky-100 text-sky-600',
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight">NLP Lab Portal</h1>
          <p className="text-gray-400 mt-2">Natural Language Processing — {labs.length} topics · {labs.reduce((a,t)=>a+t.labs.length,0)} programs</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {labs.map((topic) => (
            <Link
              key={topic.slug}
              to={`/topic/${topic.slug}`}
              className={`border rounded-xl p-5 transition-all duration-200 cursor-pointer ${colorMap[topic.color]}`}
            >
              <div className="flex items-start justify-between mb-3">
                <h2 className="font-semibold text-base">{topic.topic}</h2>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeMap[topic.color]}`}>
                  {topic.labs.length} {topic.labs.length === 1 ? 'lab' : 'labs'}
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {topic.labs.map((lab) => (
                  <span key={lab.filename} className="text-xs bg-white/60 rounded px-2 py-0.5 text-gray-600 truncate max-w-[140px]">
                    {lab.filename}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
