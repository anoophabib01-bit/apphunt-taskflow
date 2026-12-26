'use client'

export default function CookieConsent() {
  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md bg-white border border-gray-200 rounded-2xl p-6 shadow-lg z-50">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Cookie Consent
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        We use cookies to improve your experience. By continuing to visit this site you agree to our use of cookies.
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => {
            localStorage.setItem('cookie-consent', 'accepted')
            // Hide banner
          }}
          className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          Accept
        </button>
        <button
          onClick={() => {
            localStorage.setItem('cookie-consent', 'declined')
            // Hide banner
          }}
          className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
        >
          Decline
        </button>
      </div>
    </div>
  )
}
