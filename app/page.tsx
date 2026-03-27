export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8 bg-[#0a0a0a] text-white">
      <div className="w-full max-w-md md:max-w-lg bg-white/5 border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-10 text-center backdrop-blur-sm transition-all">
        <div className="space-y-6 sm:space-y-8">
          {/* Icon Section */}
          {/* Icon Section */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-red-600/20 blur-3xl rounded-full scale-75"></div>

              {/* Main icon container */}
              <div className="relative bg-red-600/10 border border-red-600/30 p-3 sm:p-3.5 md:p-4 rounded-full ring-1 ring-red-600/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 text-red-500" // اندازه کنترل‌شده
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.6} // کمی ضخیم‌تر برای زیبایی
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Badge */}
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 bg-red-600/10 text-red-500 border border-red-600/20 text-[10px] sm:text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              Suspended
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white">
            Website Temporarily <span className="text-red-500">Suspended</span>
          </h1>

          {/* Texts */}
          <div className="space-y-3">
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xs sm:max-w-none mx-auto">
              This website has been suspended due to unpaid outstanding
              invoices.
            </p>
            <p className="text-gray-500 text-[12px] sm:text-sm leading-relaxed max-w-xs sm:max-w-none mx-auto">
              If you are the owner, please contact the service provider
              immediately to restore access.
            </p>
          </div>

          <div className="border-t border-white/10 w-full"></div>

          {/* Contact Info */}
          <div className="text-[13px] sm:text-sm text-gray-400 space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row sm:justify-center gap-1 sm:gap-4">
              <span className="text-gray-500">Email:</span>
              <a
                href="mailto:support@elixflare.com"
                className="text-white hover:text-red-500 transition-colors break-all">
                support@elixflare.com
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-center gap-1 sm:gap-4">
              <span className="text-gray-500">Info:</span>
              <a
                href="https://elixcode.com/"
                target="_blank"
                className="text-white hover:text-red-500 transition-colors">
                elixcode.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
