import { Link, useParams, Navigate } from 'react-router-dom'
import labs from '../data/labs.json'

export default function TopicPage() {
  const { slug } = useParams()
  const topic = labs.find(t => t.slug === slug)
  if (!topic) return <Navigate to="/" />

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <Link to="/" className="text-sm text-gray-400 hover:text-white mb-6 inline-block">← Back to Topics</Link>
        <h1 className="text-3xl font-bold mb-1">{topic.topic}</h1>
        <p className="text-gray-400 mb-8">{topic.labs.length} program{topic.labs.length > 1 ? 's' : ''}</p>

        <div className="flex flex-col gap-3">
          {topic.labs.map((lab, i) => (
            <Link
              key={lab.filename}
              to={`/topic/${slug}/${i}`}
              className="bg-gray-900 border border-gray-800 hover:border-gray-600 rounded-xl p-5 transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">{lab.filename}</p>
                  {lab.description && <p className="text-gray-400 text-sm mt-0.5">{lab.description}</p>}
                </div>
                <div className="text-right text-xs text-gray-500 shrink-0 ml-4">
                  {lab.functions.length > 0 && <p>{lab.functions.length} fn{lab.functions.length>1?'s':''}</p>}
                  <p>{lab.code.split('\n').length} lines</p>
                </div>
              </div>
              {lab.imports.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {lab.imports.slice(0, 4).map((imp, j) => (
                    <span key={j} className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded font-mono truncate max-w-[200px]">{imp}</span>
                  ))}
                  {lab.imports.length > 4 && <span className="text-xs text-gray-500">+{lab.imports.length - 4} more</span>}
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
