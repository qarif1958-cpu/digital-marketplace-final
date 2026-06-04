export default function WhyChooseUs() {
  const points = [
    "Ready-made Digital Products",
    "Custom Development Available",
    "WhatsApp Support",
    "Affordable Pricing",
  ];

  return (
    <section className="bg-gray-50 py-20">

      <div className="container mx-auto px-4">

        <h2 className="text-3xl font-bold mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {points.map((point) => (
            <div
              key={point}
              className="bg-white p-6 rounded-xl"
            >
              {point}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}