import Link from 'next/link'

export default function ComingSoon() {
  return (
    <main className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto p-8">
        <h1 className="text-5xl font-bold mb-6">Coming Soon</h1>
        <p className="text-xl mb-8">
          We&apos;re working hard to bring you the full Scoutly experience. Stay tuned for updates!
        </p>

        <div className="bg-gray-800 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold mb-4">What is Scoutly?</h2>
          <p className="text-lg leading-relaxed mb-4">
            Scoutly is a multi-marketplace search and alert tool for resellers, collectors, and bargain hunters.
            It helps users research public listings across supported third-party marketplaces, providing price comparisons,
            alerts, and AI-powered insights to help you find the best deals.
          </p>
          <p className="text-lg leading-relaxed mb-4">
            Supported marketplaces may include platforms such as eBay, Mercari, and others.
          </p>
          <ul className="text-left mt-4 space-y-2">
            <li>• Search across multiple marketplaces in one place</li>
            <li>• Get notified when listings match your preferences</li>
            <li>• AI-assisted insights for value estimation and listing analysis</li>
            <li>• Location-based filtering for relevant results</li>
            <li>• Multiple usage modes: Casual, Reseller, Reworker</li>
          </ul>
        </div>

        <p className="text-gray-400">
          Sign up for updates or return to the main site.
        </p>
        <div className="mt-6 space-x-4">
          <Link href="/" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Back to Home
          </Link>
          <button className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded">
            Notify Me
          </button>
        </div>
      </div>
    </main>
  )
}