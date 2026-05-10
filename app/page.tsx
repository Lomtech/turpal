export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-bold text-lg text-purple-600">Fatima ✨</span>
          <div className="flex gap-6 text-sm font-medium text-gray-600">
            <a href="#ueber-mich" className="hover:text-purple-600 transition-colors">Über mich</a>
            <a href="#interessen" className="hover:text-purple-600 transition-colors">Interessen</a>
            <a href="#kontakt" className="hover:text-purple-600 transition-colors">Kontakt</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-7xl mb-6">👋</div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            Hi, ich bin Fatima!
          </h1>
          <p className="text-xl text-gray-500 mb-8 leading-relaxed">
            Willkommen auf meiner Website. Hier kannst du alles über mich erfahren.
          </p>
          <a
            href="#ueber-mich"
            className="inline-block bg-purple-600 text-white px-8 py-3 rounded-full font-medium hover:bg-purple-700 transition-colors"
          >
            Mehr über mich →
          </a>
        </div>
      </section>

      {/* Über mich */}
      <section id="ueber-mich" className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">Über mich</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="text-3xl mb-3">🙋‍♀️</div>
              <h3 className="font-semibold text-lg mb-2">Wer bin ich?</h3>
              <p className="text-gray-600 leading-relaxed">
                Ich bin Fatima, und das hier ist meine persönliche Website.
                Hier teile ich, wer ich bin und was mich bewegt.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="text-3xl mb-3">📍</div>
              <h3 className="font-semibold text-lg mb-2">Wo ich bin</h3>
              <p className="text-gray-600 leading-relaxed">
                Hier kannst du deinen Wohnort oder deine Stadt eintragen.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="text-3xl mb-3">💼</div>
              <h3 className="font-semibold text-lg mb-2">Was ich mache</h3>
              <p className="text-gray-600 leading-relaxed">
                Schreib hier was du beruflich oder in der Ausbildung machst.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="font-semibold text-lg mb-2">Mein Ziel</h3>
              <p className="text-gray-600 leading-relaxed">
                Was willst du erreichen? Was treibt dich an? Schreib es hier.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interessen */}
      <section id="interessen" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-center">Meine Interessen</h2>
          <p className="text-center text-gray-500 mb-10">Was ich liebe und was mich begeistert</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              { emoji: "🎵", label: "Musik" },
              { emoji: "✈️", label: "Reisen" },
              { emoji: "📸", label: "Fotografie" },
              { emoji: "🍕", label: "Kochen" },
              { emoji: "📚", label: "Lesen" },
              { emoji: "💻", label: "Technologie" },
              { emoji: "🎨", label: "Kreativität" },
              { emoji: "🏃‍♀️", label: "Sport" },
            ].map(({ emoji, label }) => (
              <span
                key={label}
                className="flex items-center gap-2 bg-purple-50 text-purple-700 px-5 py-2 rounded-full font-medium text-sm"
              >
                {emoji} {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="py-20 px-6 bg-gray-50">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Kontakt</h2>
          <p className="text-gray-500 mb-8">Schreib mir gerne — ich freue mich über Nachrichten!</p>
          <div className="flex flex-col gap-4">
            <a
              href="mailto:deine@email.de"
              className="flex items-center justify-center gap-3 bg-white border border-gray-200 rounded-2xl px-6 py-4 hover:border-purple-300 hover:shadow-sm transition-all"
            >
              <span className="text-2xl">📧</span>
              <span className="font-medium">deine@email.de</span>
            </a>
            <a
              href="https://instagram.com/deinname"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-white border border-gray-200 rounded-2xl px-6 py-4 hover:border-purple-300 hover:shadow-sm transition-all"
            >
              <span className="text-2xl">📱</span>
              <span className="font-medium">@deinname auf Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Fatima Inderbieva · Mit ❤️ gemacht
      </footer>

    </div>
  );
}
