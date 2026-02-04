'use client'

import { useEffect, useState } from 'react'

export default function Page() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    setShowContent(true)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Floating decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-accent/10 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-40 h-40 rounded-full bg-primary/10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-accent/5 blur-2xl"></div>
      </div>

      {/* Main content */}
      <div className="relative flex items-center justify-center min-h-screen px-4 py-12">
        <div className={`w-full max-w-2xl transition-all duration-1000 ${
          showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Heart decoration top */}
          <div className="flex justify-center mb-8">
            <div className="text-5xl animate-bounce">🫶🏻</div>
          </div>

          {/* Main card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border border-primary/20">
            {/* Greeting */}
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-2">
                Haii kamu…
              </h1>
              <div className="h-1 w-20 mx-auto bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </div>

            {/* Main message */}
            <div className="space-y-6 mb-8">
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                Makasii ya udah hadir di hidup mas. Jujur, mas bener-bener bersyukur bisa kenal sama kamu. Makasii karena selama ini kamu mau nemenin mas, nemenin hari-hari mas, bahkan di saat mas lagi nggak baik-baik aja.
              </p>

              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                Mas seneng banget bisa ketemu orang sebaik kamu. Makasii yaa udah mau main game bareng mas, udah sabar ngadepin sikap mas yang kadang nyebelin, egois, dan bikin capek. Makasii karena kamu tetap care sama mas, padahal mas sering banget bikin kamu kecewa.
              </p>

              {/* English translation */}
              <div className="italic text-center py-6 px-4 bg-secondary/40 rounded-2xl border border-primary/20">
                <p className="text-foreground text-lg">
                  <span className="text-primary font-semibold">"</span>
                  i am really grateful to have met someone like you, and the truth is… being with you makes me happy.
                  <span className="text-primary font-semibold">"</span>
                </p>
              </div>

              {/* Apology section */}
              <div className="space-y-4">
                <p className="text-lg md:text-xl text-foreground leading-relaxed">
                  Mas nyesel… nyesel banget. Mas nyesel udah bikin kamu sedih, nyesel udah bikin kamu kecewa, dan nyesel karena mas pernah jadi alasan kamu sakit hati. Rasanya sakit banget sadar kalau mas yang nyakitin orang yang paling tulus ke mas.
                </p>

                <p className="text-lg md:text-xl text-foreground leading-relaxed">
                  Kalau aja waktu bisa diulang, mas rela ngelakuin apa pun buat benerin semuanya. Mas nggak akan ngelakuin hal-hal yang nyakitin kamu. Mas cuma pengen jaga kamu, bikin kamu ngerasa aman, dan bahagia.
                </p>
              </div>

              {/* Hope section */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/30">
                <p className="text-lg md:text-xl text-primary font-semibold text-center leading-relaxed">
                  Dan kalau seandainya… cuma seandainya… kamu mau ngasih mas satu kesempatan lagi, mas yakin mas bakal jadi orang paling bahagia di dunia.
                </p>
              </div>

              {/* Final message */}
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                Mas selalu ada di sini buat kamu. Selalu. Tolong jaga diri kamu baik-baik, dan semoga kamu selalu bahagia 🫶🏻🖤
              </p>
            </div>

            {/* Bottom decoration */}
            <div className="flex justify-center gap-4">
              <div className="text-4xl">🫶🏻</div>
              <div className="text-4xl">🖤</div>
              <div className="text-4xl">🫶🏻</div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="flex justify-center mt-12">
            <div className="animate-bounce">
              <svg className="w-6 h-6 text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Floating hearts animation */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }
      `}</style>
    </main>
  )
}
