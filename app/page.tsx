import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Banner - full bleed, no header */}
      <section className="relative">
        <Image
          src="/images/hero-banner.png"
          alt="iMali Remit - Mali Yami - Keep Your Cash"
          width={1640}
          height={720}
          className="w-full h-auto"
          priority
        />
      </section>

      {/* App Store Buttons - solid blue */}
      <section className="bg-[#003c77] py-6 px-6">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://apps.apple.com/za/app/imali-express-remit/id6504567814"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors text-center"
          >
            Get it on App Store
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=za.co.cloudworks.imali"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors text-center"
          >
            Get it on Play Store
          </a>
        </div>
      </section>

      {/* Download CTA + Description - solid blue */}
      <section className="bg-[#003c77] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Download The iMali Remit App Today
          </h1>
          <p className="text-lg md:text-xl text-white/85 mb-4 max-w-3xl mx-auto">
            Mali Yami means taking care of your family and your future. We
            believe in <strong className="text-white">zero exclusion</strong>,
            so anyone can open an account today. All you need to get started is
            an SA ID, foreign passport, or permit. Send your money home{" "}
            <strong className="text-white">instantly</strong> and{" "}
            <strong className="text-white">safely</strong> with the iMali Remit
            App. We make cross border payments to over 40 countries easy and
            convenient.
          </p>
        </div>

        {/* Flags */}
        <div className="max-w-3xl mx-auto mt-10 text-center">
          <Image
            src="/images/flags.png"
            alt="Supported countries"
            width={800}
            height={100}
            className="w-full max-w-2xl mx-auto h-auto"
          />
          <p className="text-white text-lg mt-4">And 30+ more countries.</p>
        </div>
      </section>

      {/* We Protect Your Hard Work - blue to purple gradient */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#003c77] to-[#4a1942]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              We Protect Your
              <br />
              <strong>Hard Work</strong>
            </h2>
          </div>
          <div>
            <p className="text-white/90 text-lg">
              <strong className="text-white">Safe</strong>,{" "}
              <strong className="text-white">secure</strong>, and{" "}
              <strong className="text-white">approved</strong> by the South
              African Reserve Bank, iMali Express lets you send money{" "}
              <strong className="text-white">fast</strong> at{" "}
              <strong className="text-white">low cost</strong> &ndash; so more
              of your wages go straight to your family
            </p>
          </div>
        </div>
      </section>

      {/* SA Residents & Foreign Nationals - purple to red gradient */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#4a1942] to-[#8b1a1a]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* SA Residents */}
            <div className="bg-[#003c77]/80 backdrop-blur rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-white">
                South African Residents
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-[#e22525] text-lg mt-0.5">&#10003;</span>
                  <span className="text-white">Valid South African ID or Smart Card</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#e22525] text-lg mt-0.5">&#10003;</span>
                  <span className="text-white">Proof of address required</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#e22525] text-lg mt-0.5">&#10003;</span>
                  <span className="text-white">Ready to send cash in minutes</span>
                </li>
              </ul>
              <a
                href="https://linktr.ee/imaliexpressremit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#e22525] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get Started
              </a>
            </div>

            {/* Foreign Nationals */}
            <div className="bg-[#e22525]/80 backdrop-blur rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-white">
                Foreign Nationals
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <span className="text-white text-lg mt-0.5">&#10003;</span>
                  <span className="text-white">Valid Foreign Passport</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white text-lg mt-0.5">&#10003;</span>
                  <span className="text-white">Valid Work Permit</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white text-lg mt-0.5">&#10003;</span>
                  <span className="text-white">Proof of address required</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white text-lg mt-0.5">&#10003;</span>
                  <span className="text-white">Competitive rates on every transfer</span>
                </li>
              </ul>
              <a
                href="https://linktr.ee/imaliexpressremit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#003c77] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Got A Different Permit? - 4 white cards in a row on light pink/red bg */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#8b1a1a] to-[#e8c4c4]">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Got A Different Permit?
          </h2>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 text-center shadow-md">
            <div className="w-14 h-14 bg-[#e22525] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              1
            </div>
            <p className="text-gray-800 font-medium">
              Upload your current documents in the app
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md">
            <div className="w-14 h-14 bg-[#e22525] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              2
            </div>
            <p className="text-gray-800 font-medium">
              Let our expert support team review your profile
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md">
            <div className="w-14 h-14 bg-[#e22525] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              3
            </div>
            <p className="text-gray-800 font-medium">
              Get approved from the comfort of your home
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md">
            <div className="w-14 h-14 bg-[#e22525] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              4
            </div>
            <p className="text-gray-800 font-medium">
              Start sending money safely
            </p>
          </div>
        </div>
      </section>

      {/* Hero Banner repeat - on light pink */}
      <section className="bg-[#e8c4c4]">
        <Image
          src="/images/hero-banner.png"
          alt="Mali Yami - Keep Your Cash"
          width={1640}
          height={720}
          className="w-full h-auto"
        />
      </section>

      {/* Support Section - contained card layout */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#e8c4c4] to-[#003c77]">
        <div className="max-w-5xl mx-auto bg-[#003c77] rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2">
            {/* Left side - text content */}
            <div className="p-10 md:p-12 flex flex-col justify-center">
              <Image
                src="/images/logo-white.webp"
                alt="iMali Express"
                width={160}
                height={40}
                className="h-10 w-auto mb-6"
              />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                <span className="text-[#e22525]">Support</span> For Your
              </h2>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Own Account
              </h2>
              <p className="text-white/80 mb-8 text-base">
                You always have a dedicated support team on hand to help you
                with whatever you need. Whether you need guidance through the
                setup process or have questions about a transaction, reach out
                to our team to start sending money.
              </p>
              <div className="space-y-3">
                <a
                  href="tel:+27600492952"
                  className="flex items-center gap-3 bg-white rounded-full px-6 py-3 hover:bg-gray-100 transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-[#e22525]"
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
                  <span className="text-gray-700">
                    iMali Remit App Support -{" "}
                    <strong className="text-[#e22525]">060 049 2952</strong>
                  </span>
                </a>
                <a
                  href="mailto:support@imaliexpress.co.za"
                  className="flex items-center gap-3 bg-white rounded-full px-6 py-3 hover:bg-gray-100 transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-[#e22525]"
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
                  <span className="text-gray-700">
                    <span className="text-[#e22525]">Fast</span> digital
                    assistance -{" "}
                    <strong className="text-[#e22525]">
                      support@imaliexpress.co.za
                    </strong>
                  </span>
                </a>
              </div>
            </div>
            {/* Right side - app screenshot */}
            <div className="bg-[#e22525] flex items-end justify-center p-6 md:p-0">
              <Image
                src="/images/support-image.webp"
                alt="iMali Remit App Support"
                width={500}
                height={450}
                className="w-full max-w-sm h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer - solid blue */}
      <footer className="bg-[#003c77] text-white py-8 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Image
            src="/images/logo-white.webp"
            alt="iMali Express"
            width={140}
            height={35}
            className="h-8 w-auto mx-auto mb-4"
          />
          <p className="text-white/60 text-sm">
            iMali Express (PTY) LTD. SARB approved cross-border remittance
            provider.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/27600492952"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25d366] hover:bg-[#20bd5a] w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-colors"
        aria-label="Chat on WhatsApp"
      >
        <svg
          className="w-8 h-8 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </main>
  );
}
