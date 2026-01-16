export default function TimeSavings() {
  return (
    <section className="bg-gray-800 text-white py-20">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Save Hours Every Week</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Manual Browsing</h3>
            <p>Hours spent checking multiple sites, comparing prices, verifying sellers.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Scoutly</h3>
            <p>Instant results from all marketplaces in one place, with AI insights.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Your Time Back</h3>
            <p>Focus on deals, not searching. Alerts notify you when items match.</p>
          </div>
        </div>
      </div>
    </section>
  )
}