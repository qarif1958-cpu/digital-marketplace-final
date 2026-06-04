import PageWrapper from "@/components/PageWrapper";

export default function FAQPage() {
  return (
    <PageWrapper title="Frequently Asked Questions">
      <div className="space-y-6 mt-4">
        <div className="border rounded-xl p-5">
          <h2 className="font-semibold text-black">How will I receive products?</h2>
          <p className="mt-2 text-gray-600">Products are delivered via download link, email or WhatsApp.</p>
        </div>
        <div className="border rounded-xl p-5">
          <h2 className="font-semibold text-black">Do you provide support?</h2>
          <p className="mt-2 text-gray-600">Yes. Product support depends on package.</p>
        </div>
      </div>
    </PageWrapper>
  );
}
