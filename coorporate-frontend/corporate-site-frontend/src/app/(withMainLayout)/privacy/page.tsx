 

import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-16 text-gray-800">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

      <p className="mb-4 text-sm text-gray-500">Effective Date: July 22, 2025</p>

      <section className="space-y-6 text-base leading-7">
        <p>
          At <strong>Janata Technologies</strong>, your privacy is important to us. This policy explains how we collect, use, and protect your information.
        </p>

        <div>
          <h2 className="font-semibold text-lg">1. Information We Collect</h2>
          <p>
            We may collect your name, email, phone number, address, and device/browser information when you interact with our site or services.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">2. How We Use Your Information</h2>
          <p>
            Your data helps us process orders, provide customer support, improve our offerings, and communicate important updates.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">3. Data Sharing</h2>
          <p>
            We do not sell or rent your data. It may be shared with trusted third parties for order fulfillment, analytics, or legal compliance.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">4. Cookies</h2>
          <p>
            We use cookies to enhance user experience and track website performance. You can manage cookies via your browser settings.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">5. Your Rights</h2>
          <p>
            You may request to access, update, or delete your personal data. Contact us at <a href="mailto:info@jctl.com" className="text-blue-600 underline">info@jctl.com</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
