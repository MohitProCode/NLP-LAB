import { useParams, Navigate, Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import labs from '../data/labs.json'

export default function LabPage() {
  const { slug, index } = useParams()
  const topic = labs.find(t => t.slug === slug)
  if (!topic) return <Navigate to="/" />
  const lab = topic.labs[parseInt(index)]
  if (!lab) return <Navigate to={`/topic/${slug}`} />

  const [copied, setCopied] = useState(false)
  const codeRef = useRef(null)

  useEffect(() => {
    if (window.hljs && codeRef.current) {
      codeRef.current.removeAttribute('data-highlighted')
      window.hljs.highlightElement(codeRef.current)
    }
  }, [lab])

  const copy = () => {
    navigator.clipboard.writeText(lab.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const idx = parseInt(index)

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-800 px-6 py-4 flex items-center gap-4">
        <Link to={`/topic/${slug}`} className="text-gray-400 hover:text-white text-sm">← {topic.topic}</Link>
        <span className="text-gray-600">/</span>
        <span className="text-sm font-mono text-white">{lab.filename}</span>
        <div className="ml-auto flex gap-2">
          {idx > 0 && (
            <Link to={`/topic/${slug}/${idx - 1}`} className="text-xs px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg">← Prev</Link>
          )}
          {idx < topic.labs.length - 1 && (
            <Link to={`/topic/${slug}/${idx + 1}`} className="text-xs px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg">Next →</Link>
          )}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-56 shrink-0 border-r border-gray-800 p-4 overflow-y-auto">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Files</p>
          {topic.labs.map((l, i) => (
            <Link
              key={l.filename}
              to={`/topic/${slug}/${i}`}
              className={`block text-sm px-3 py-2 rounded-lg mb-1 truncate transition-colors ${i === idx ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-900'}`}
            >
              {l.filename}
            </Link>
          ))}

          {lab.functions.length > 0 && (
            <>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-5 mb-3">Functions</p>
              {lab.functions.map(fn => (
                <p key={fn} className="text-xs font-mono text-gray-400 px-3 py-1">{fn}()</p>
              ))}
            </>
          )}
        </div>

        {/* Code */}
        <div className="flex-1 overflow-auto relative">
          <button
            onClick={copy}
            className="absolute top-4 right-4 z-10 text-xs px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
          <pre className="h-full m-0 text-sm">
            <code ref={codeRef} className="language-python hljs !bg-gray-950 !p-6 block h-full">
              {lab.code}
            </code>
          </pre>
        </div>
      </div>
    </div>
  )
}
