import Link from 'next/link';

const models = [
  {
    id: 1,
    name: 'Challenger',
    category: 'Touring',
    description: 'Ultimate touring machine with premium features',
    image: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800',
    startingPrice: '$27,999',
  },
  {
    id: 2,
    name: 'Roadmaster',
    category: 'Touring',
    description: 'Luxury touring with unmatched comfort',
    image: 'https://images.unsplash.com/photo-1558980663-4e0313b4d6f0?w=800',
    startingPrice: '$29,999',
  },
  {
    id: 3,
    name: 'Chief',
    category: 'Cruiser',
    description: 'Classic American cruiser with modern power',
    image: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800',
    startingPrice: '$15,999',
  },
  {
    id: 4,
    name: 'Scout',
    category: 'Cruiser',
    description: 'Lightweight, agile, and powerful',
    image: 'https://images.unsplash.com/photo-1558980663-4e0313b4d6f0?w=800',
    startingPrice: '$11,999',
  },
  {
    id: 5,
    name: 'FTR',
    category: 'Sport',
    description: 'Race-inspired performance and style',
    image: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800',
    startingPrice: '$14,999',
  },
  {
    id: 6,
    name: 'Springfield',
    category: 'Touring',
    description: 'Heritage touring with modern amenities',
    image: 'https://images.unsplash.com/photo-1558980663-4e0313b4d6f0?w=800',
    startingPrice: '$24,999',
  },
];

export default function Models() {
  return (
    <section id="models" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            OUR MODELS
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the perfect Indian Motorcycle for your riding style
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {models.map((model) => (
            <Link
              key={model.id}
              href={model.id === 3 ? '/configurator' : `#model-${model.id}`}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-gray-200">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{
                    backgroundImage: `url(${model.image})`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <span className="text-sm font-medium text-indian-red uppercase tracking-wide">
                  {model.category}
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-1">{model.name}</h3>
                <p className="text-sm text-gray-200 mb-3">{model.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">Starting at {model.startingPrice}</span>
                  <span className="text-indian-red font-semibold group-hover:translate-x-2 transition-transform">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="#all-models"
            className="inline-flex items-center px-8 py-4 bg-indian-red text-white text-lg font-semibold rounded-md hover:bg-red-700 transition-colors"
          >
            View All Models
          </Link>
        </div>
      </div>
    </section>
  );
}

