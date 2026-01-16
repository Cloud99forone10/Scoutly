export default function FeatureHighlights() {
  return (
    <section className="bg-gray-900 text-white py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Powerful Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Multi-Platform Search</h3>
            <p>Search across eBay, Mercari, StockX, and more in one place.</p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Smart Alerts</h3>
            <p>Get notified when new items match your criteria.</p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">AI Insights</h3>
            <p>Fraud detection, seller legitimacy, item value estimation.</p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Location-Based Results</h3>
            <p>Filter by state and county for relevant listings.</p>
          </div>
        </div>
      </div>
    </section>
  )
}