export default function ContactCTA() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="bg-teal-600 text-white rounded-2xl p-10 text-center shadow-lg">
          
          <h2 className="text-4xl font-bold">
            Need Something Custom?
          </h2>
          
          <p className="mt-4 text-teal-50 text-lg">
            Chat with us on WhatsApp and get a custom solution.
          </p>
          
          {/* Fixed WhatsApp Button */}
          <a
            href="https://wa.me/919118797950"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-white text-teal-600 hover:bg-gray-100 transition-colors px-8 py-3 rounded-lg font-bold shadow-sm hover:shadow-md hover:-translate-y-1"
          >
            Chat on WhatsApp
          </a>

        </div>
      </div>
    </section>
  );
}