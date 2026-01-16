export default function PricingSection() {
  return (
    <section className="bg-gray-800 text-white py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Choose Your Plan</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-gray-700 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Free</h3>
            <p className="text-2xl font-bold mb-4">$0</p>
            <ul className="mb-4">
              <li>3 marketplaces</li>
              <li>Basic AI insights</li>
              <li>Limited alerts</li>
            </ul>
            <button className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded w-full">
              Get Started
            </button>
          </div>
          <div className="bg-gray-700 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Starter</h3>
            <p className="text-2xl font-bold mb-4">$6.99/mo</p>
            <ul className="mb-4">
              <li>5 marketplaces</li>
              <li>Medium AI insights</li>
              <li>More alerts</li>
            </ul>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full">
              Choose Starter
            </button>
          </div>
          <div className="bg-blue-600 p-6 rounded-lg relative">
            <span className="absolute top-0 right-0 bg-yellow-500 text-black px-2 py-1 text-sm rounded">Most Popular</span>
            <h3 className="text-xl font-semibold mb-4">Plus</h3>
            <p className="text-2xl font-bold mb-4">$14.99/mo</p>
            <ul className="mb-4">
              <li>10 marketplaces</li>
              <li>Advanced AI insights</li>
              <li>Real-time alerts</li>
            </ul>
            <button className="bg-white text-blue-600 font-bold py-2 px-4 rounded w-full">
              Choose Plus
            </button>
          </div>
          <div className="bg-gray-700 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Pro</h3>
            <p className="text-2xl font-bold mb-4">$19.99/mo</p>
            <ul className="mb-4">
              <li>Unlimited marketplaces</li>
              <li>Full AI insights</li>
              <li>Real-time alerts</li>
            </ul>
            <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-full">
              Choose Pro
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}