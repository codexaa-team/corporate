 
import React from "react";

export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-16 text-gray-800">
      <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>

      <p className="mb-4 text-sm text-gray-500">Effective Date: July 22, 2025</p>

      <section className="space-y-6 text-base leading-7">
        <p>
          Welcome to <strong>Janata Technologies</strong>. By accessing or using our website, products, or services, you agree to these terms. Please read them carefully.
        </p>

        <div>
          <h2 className="font-semibold text-lg">1. Acceptance of Terms</h2>
          <p>Using our site means you agree to these Terms. If not, please do not use our services.</p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">2. Products & Services</h2>
          <p>
            We strive to offer accurate details and pricing. However, we may update or correct content at any time without notice.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">3. Intellectual Property</h2>
          <p>
            All content including text, graphics, and logos are property of Janata Technologies and protected by law.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">4. User Responsibilities</h2>
          <p>
            Do not misuse the site, attempt unauthorized access, or disrupt functionality.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">5. Order & Payment</h2>
          <p>
            Orders must be fully paid before shipment. We use secure gateways for all payments.
          </p>
        </div>
      </section>
    </main>
  );
}
