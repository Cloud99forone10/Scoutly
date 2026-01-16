'use client'

import { useState } from 'react'

export default function AIInsights() {
  const [input, setInput] = useState('')
  const [insight, setInsight] = useState('')
  const [loading, setLoading] = useState(false)

  const getInsight = async () => {
    setLoading(true)
    setInsight('AI insights are not available in this demo version. Full functionality requires server deployment.')
    setLoading(false)
  }

  return (
    <section className="bg-gray-800 text-white py-20">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">AI Insights Demo</h2>
        <p className="mb-4">Enter an item to search on eBay and get AI-powered analysis for scams, legitimacy, and value.</p>
        <input
          type="text"
          className="w-full max-w-lg p-4 bg-gray-700 text-white rounded mb-4"
          placeholder="e.g., laptop, iPhone, gaming PC"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <br />
        <button
          onClick={getInsight}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : 'Get AI Insight'}
        </button>
        {insight && (
          <div className="mt-8 p-4 bg-gray-700 rounded max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-2">AI Insight:</h3>
            <p>{insight}</p>
          </div>
        )}
      </div>
    </section>
  )
}