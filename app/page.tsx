import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-[#1a1a2e] text-white py-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/images/icon.png"
            alt="iMali Express"
            width={40}
            height={40}
            className="h-10 w-10 rounded-lg"
          />
          <Image
            src="/images/logo-white.webp"
            alt="iMali Express"
            width={160}
            height={40}
            className="h-8 w-auto"
          />
        </div>
        <a
          href="https://wa.me/27600492952"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
        >
          WhatsApp Us
        </a>
      </header>

      {/* Hero Section */}
      <section className="relative">
        <Image
          src="/images/hero-banner.png"
          alt="iMali Remit Banner"
          width={1640}
          height={720}
          className="w-full h-auto"
          priority
        />
        <div className="bg-[#1a1a2e] text-white py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Download The iMali Remit App Today
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-2xl mx-auto">
              Mali Yami means taking care of your family and your future. We
              believe in zero exclusion, so anyone can open an account today.
            </p>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              All you need is your SA ID, foreign passport, or permit to start
              sending money instantly and safely to over 40 countries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://apps.apple.com/za/app/imali-express-remit/id6504567814"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#1a1a2e] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Get it on App Store
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=za.co.cloudworks.imali"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#e85d04] text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get it on Play Store
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* We Protect Your Hard Work */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              We Protect Your Hard Work
            </h2>
            <ul className="space-y-4 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-[#e85d04] text-xl mt-0.5">&#10003;</span>
                <span>South African Reserve Bank approved</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#e85d04] text-xl mt-0.5">&#10003;</span>
                <span>Low-cost, fast transfers to 40+ countries</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#e85d04] text-xl mt-0.5">&#10003;</span>
                <span>Fraud protection and full regulatory compliance</span>
              </li>
            </ul>
          </div>
          <div className="flex justify-center">
            <Image
              src="/images/flags.png"
              alt="Supported countries"
              width={600}
              height={400}
              className="w-full max-w-md h-auto"
            />
          </div>
        </div>
      </section>

      {/* SA Residents & Foreign Nationals */}
      <section className="py-20 px-6 bg-[#f5f7fa]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* SA Residents */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold mb-4">
                South African Residents
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-[#e85d04] text-lg mt-0.5">&#10003;</span>
                  <span>Valid South African ID or Smart Card</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#e85d04] text-lg mt-0.5">&#10003;</span>
                  <span>Proof of address required</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#e85d04] text-lg mt-0.5">&#10003;</span>
                  <span>Ready to send cash in minutes</span>
                </li>
              </ul>
              <a
                href="https://linktr.ee/imaliexpressremit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#e85d04] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get Started
              </a>
            </div>

            {/* Foreign Nationals */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold mb-4">Foreign Nationals</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-[#e85d04] text-lg mt-0.5">&#10003;</span>
                  <span>Valid Foreign Passport</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#e85d04] text-lg mt-0.5">&#10003;</span>
                  <span>Valid Work Permit</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#e85d04] text-lg mt-0.5">&#10003;</span>
                  <span>Proof of address required</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#e85d04] text-lg mt-0.5">&#10003;</span>
                  <span>Competitive rates on every transfer</span>
                </li>
              </ul>
              <a
                href="https://linktr.ee/imaliexpressremit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#e85d04] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Got A Different Permit? */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <Image
              src="/images/app-screenshot.png"
              alt="iMali Remit App"
              width={500}
              height={500}
              className="w-full max-w-sm h-auto"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Got A Different Permit?
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              Our four-step digital approval process makes it easy:
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#e85d04] text-white rounded-full flex items-center justify-center text-lg font-bold shrink-0">
                  1
                </div>
                <p className="text-gray-700 pt-1.5">
                  Upload your documents through the app
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#e85d04] text-white rounded-full flex items-center justify-center text-lg font-bold shrink-0">
                  2
                </div>
                <p className="text-gray-700 pt-1.5">
                  Our team reviews your application
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#e85d04] text-white rounded-full flex items-center justify-center text-lg font-bold shrink-0">
                  3
                </div>
                <p className="text-gray-700 pt-1.5">
                  Get approved quickly and securely
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#e85d04] text-white rounded-full flex items-center justify-center text-lg font-bold shrink-0">
                  4
                </div>
                <p className="text-gray-700 pt-1.5">
                  Start sending money to your loved ones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Showcase */}
      <section className="py-16 px-6 bg-[#1a1a2e]">
        <div className="max-w-3xl mx-auto flex justify-center">
          <Image
            src="/images/square-social.png"
            alt="iMali Remit app showcase"
            width={600}
            height={600}
            className="w-full max-w-lg h-auto rounded-2xl"
          />
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Support For Your Own Account
            </h2>
            <div className="space-y-4">
              <a
                href="tel:+27600492952"
                className="flex items-center gap-3 text-lg hover:text-[#e85d04] transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                +27 60 049 2952
              </a>
              <a
                href="mailto:support@imaliexpress.co.za"
                className="flex items-center gap-3 text-lg hover:text-[#e85d04] transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                support@imaliexpress.co.za
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="/images/support-image.webp"
              alt="Support"
              width={500}
              height={450}
              className="w-full max-w-sm h-auto"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a2e] text-white py-8 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Image
            src="/images/logo-white.webp"
            alt="iMali Express"
            width={140}
            height={35}
            className="h-8 w-auto mx-auto mb-4"
          />
          <p className="text-gray-400 text-sm">
            iMali Express (PTY) LTD. SARB approved cross-border remittance
            provider.
          </p>
        </div>
      </footer>
    </main>
  );
}
