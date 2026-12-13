
export const metadata = {
  title: "About Us | ShopEase",
  description: "Discover our story, values and commitment to making online shopping simple.",
};

const features = [
  {
    number: "01",
    icon: "✦",
    title: "Curated Products",
    description:
      "Discover carefully selected products across fashion, electronics, home essentials and more.",
  },
  {
    number: "02",
    icon: "♡",
    title: "Shopping Made Easy",
    description:
      "Enjoy a smooth shopping experience with easy navigation, detailed product information and a simple cart.",
  },
  {
    number: "03",
    icon: "✧",
    title: "Customer First",
    description:
      "Your satisfaction matters. We aim to make every shopping experience convenient and enjoyable.",
  },
];

export default function AboutUsPage() {
  return (
    <main className="bg-white text-gray-900">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#f7f5f0]">
        <div className="max-w-7xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-gray-500 mb-5">
              About Our Store
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
              Shopping
              <span className="block text-gray-400 font-light">
                made better.
              </span>
            </h1>

            <p className="text-gray-600 text-base md:text-lg leading-8 mt-7 max-w-lg">
              We believe shopping should be simple, inspiring and enjoyable.
              Explore products you love, discover new favourites and find
              everything you need in one place.
            </p>

            <a
              href="/products"
              className="inline-flex items-center gap-3 bg-black text-white px-7 py-4 rounded-full mt-8 hover:bg-gray-800 transition"
            >
              Explore Collection
              <span>→</span>
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
              alt="Modern shopping store"
              className="w-full h-[350px] md:h-[480px] object-cover rounded-2xl"
            />

            <div className="absolute -bottom-5 -left-3 md:-left-8 bg-white p-5 md:p-7 rounded-xl shadow-lg">
              <p className="text-3xl font-bold">100%</p>
              <p className="text-sm text-gray-500 mt-1">
                Shopping made simple
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* OUR STORY */}
      <section className="max-w-7xl mx-auto px-5 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500 mb-4">
              Our Story
            </p>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              More than just a shopping destination.
            </h2>
          </div>

          <div className="space-y-5 text-gray-600 leading-8">
            <p>
              Our store was created with one simple idea: make finding
              everyday essentials and favourite products easier for everyone.
            </p>

            <p>
              From fashion and lifestyle to electronics and home essentials,
              we bring different collections together in one convenient
              shopping destination.
            </p>

            <p>
              We continuously work to improve the way people discover,
              explore and shop online.
            </p>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#f8f8f8] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5">

          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gray-500 mb-4">
              Why Choose Us
            </p>

            <h2 className="text-3xl md:text-5xl font-bold">
              A better way to shop.
            </h2>

            <p className="text-gray-600 mt-5 leading-7">
              Everything we do is focused on creating a convenient and
              enjoyable shopping experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((item) => (
              <article
                key={item.number}
                className="bg-white p-8 md:p-9 rounded-2xl border border-gray-100 hover:shadow-xl transition duration-300"
              >
                <div className="flex justify-between items-center mb-10">
                  <span className="text-3xl">{item.icon}</span>
                  <span className="text-sm text-gray-400">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-500 leading-7 text-sm">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="bg-black text-white rounded-3xl px-7 py-16 md:p-20 text-center">

          <p className="text-sm uppercase tracking-[0.25em] text-gray-400 mb-5">
            Start Exploring
          </p>

          <h2 className="text-3xl md:text-5xl font-bold max-w-2xl mx-auto leading-tight">
            Find something you'll love.
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto leading-7">
            Discover our collections and make your next shopping experience
            a little more special.
          </p>

          <a
            href="/"
            className="inline-block bg-white text-black px-8 py-4 rounded-full mt-8 font-semibold hover:bg-gray-200 transition"
          >
            Shop Now →
          </a>

        </div>
      </section>

    </main>
  );
}
