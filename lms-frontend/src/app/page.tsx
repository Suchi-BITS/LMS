import Link from 'next/link'

export default function HomePage() {
  return (
    <main style={{ padding: 40 }}>
      <h1>AI Training Platform</h1>
      <p>Learn Agentic AI, LangGraph, and RAG systems.</p>

      <div style={{ marginTop: 20 }}>
        <Link href="/courses">Browse Courses</Link>
        <br />
        <Link href="/login">Login</Link>
      </div>
    </main>
  )
}
