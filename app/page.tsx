'use client'

import { useEffect, useState } from 'react'
import { FlowerViewer } from '@/components/flower-viewer'

export default function Page() {
  const [showContent, setShowContent] = useState(false)
  const [show3D, setShow3D] = useState(false)
  const [modelPath, setModelPath] = useState('')

  useEffect(() => {
    setShowContent(true)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-muted/40 overflow-x-hidden">
      {/* Atmospheric background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-accent/8 blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-primary/8 blur-3xl"></div>
        <div className="absolute top-1/3 left-1/2 w-64 h-64 rounded-full bg-secondary/15 blur-2xl animate-pulse"></div>
      </div>

      {/* Floating hearts */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-3xl opacity-20 animate-pulse">♥️</div>
        <div className="absolute top-32 right-12 text-2xl opacity-30" style={{ animation: 'float 6s ease-in infinite' }}>♥️</div>
        <div className="absolute bottom-40 left-20 text-2xl opacity-25" style={{ animation: 'float 8s ease-in infinite 2s' }}>♥️</div>
        <div className="absolute bottom-20 right-32 text-3xl opacity-20" style={{ animation: 'float 7s ease-in infinite 1s' }}>♥️</div>
        <div className="absolute top-1/2 right-10 text-2xl opacity-15" style={{ animation: 'float 9s ease-in infinite 3s' }}>♥️</div>
        <div className="absolute top-1/3 left-1/4 text-xl opacity-20">💗</div>
        <div className="absolute bottom-1/3 right-1/4 text-xl opacity-15">💗</div>
      </div>

      {/* Main content */}
      <div className="relative flex items-center justify-center min-h-screen px-4 py-16">
        <div className={`w-full max-w-3xl transition-all duration-1500 ${
          showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          {/* Subtle opening line */}
          <div className="text-center mb-12">
            <div className="flex justify-center gap-3 mb-4">
              <span className="text-2xl animate-pulse">♥️</span>
              <p className="text-sm md:text-base text-muted-foreground uppercase tracking-widest">
                Untuk seseorang istimewa
              </p>
              <span className="text-2xl animate-pulse">♥️</span>
            </div>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/50"></div>
              <h1 className="text-5xl md:text-6xl font-light text-primary italic">Haii kamu…</h1>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/50"></div>
            </div>
          </div>

          {/* Photo gallery section */}
          <div className="mb-12 flex justify-center px-2">
            <div className="relative group max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2026-02-01-20-49-40-64_c1ebbaff44ba152fb7f7c2e1f7129fd1-GfUkJOAdeaTiksG0Qc5nOnfRFDUsk9.jpg"
                alt="Precious memories together"
                className="relative w-full rounded-2xl shadow-lg border border-border/40 object-cover"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>

          {/* Main message card */}
          <div className="bg-card/60 backdrop-blur-lg rounded-2xl shadow-lg p-8 md:p-12 border border-border/40 mb-8">
            {/* Section 1: Gratitude */}
            <div className="space-y-6 mb-10 pb-8 border-b border-border/20 relative">
              <div className="absolute right-0 top-0 text-2xl opacity-30">💗</div>
              <p className="text-lg md:text-xl text-foreground leading-relaxed font-light">
                Makasii ya udah hadir di hidup mas. Jujur, mas bener-bener bersyukur bisa kenal sama kamu. Makasii karena selama ini kamu mau nemenin mas, nemenin hari-hari mas, bahkan di saat mas lagi nggak baik-baik aja.
              </p>

              <p className="text-lg md:text-xl text-foreground leading-relaxed font-light">
                Mas seneng banget bisa ketemu orang sebaik kamu. Makasii yaa udah mau main game bareng mas, udah sabar ngadepin sikap mas yang kadang nyebelin, egois, dan bikin capek. Makasii karena kamu tetap care sama mas, padahal mas sering banget bikin kamu kecewa.
              </p>
            </div>

            {/* Section 2: English quote */}
            <div className="text-center py-8 mb-10 relative">
              <div className="absolute left-0 top-1/2 text-xl opacity-25">💕</div>
              <div className="absolute right-0 top-1/2 text-xl opacity-25">💕</div>
              <p className="text-xl md:text-2xl font-light italic text-primary leading-relaxed">
                "i am really grateful to have met someone like you, and the truth is… being with you makes me happy."
              </p>
              <div className="flex justify-center mt-6 gap-3">
                <span className="text-lg opacity-40">♥️</span>
                <div className="w-1 h-1 rounded-full bg-accent"></div>
                <div className="w-1 h-1 rounded-full bg-primary"></div>
                <div className="w-1 h-1 rounded-full bg-accent"></div>
                <span className="text-lg opacity-40">♥️</span>
              </div>
            </div>

            {/* Section 3: Regret - sadder tone */}
            <div className="space-y-6 mb-10 pb-8 border-b border-border/20 relative">
              <div className="absolute right-0 top-2 text-2xl opacity-20">💔</div>
              <div className="relative">
                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary/40 to-transparent rounded-full"></div>
                <p className="text-lg md:text-xl text-foreground leading-relaxed font-light pl-4">
                  Mas nyesel… nyesel banget. Mas nyesel udah bikin kamu sedih, nyesel udah bikin kamu kecewa, dan nyesel karena mas pernah jadi alasan kamu sakit hati. Rasanya sakit banget sadar kalau mas yang nyakitin orang yang paling tulus ke mas.
                </p>
              </div>

              <p className="text-lg md:text-xl text-foreground leading-relaxed font-light">
                Kalau aja waktu bisa diulang, mas rela ngelakuin apa pun buat benerin semuanya. Mas nggak akan ngelakuin hal-hal yang nyakitin kamu. Mas cuma pengen jaga kamu, bikin kamu ngerasa aman, dan bahagia.
              </p>
            </div>

            {/* Section 4: Hope - highlighted softly */}
            <div className="bg-gradient-to-r from-primary/12 via-accent/8 to-primary/12 rounded-xl p-8 mb-10 border border-primary/20 relative">
              <div className="absolute top-4 left-6 text-2xl opacity-30">♥️</div>
              <div className="absolute bottom-4 right-6 text-2xl opacity-30">♥️</div>
              <p className="text-lg md:text-xl text-primary font-light text-center leading-relaxed">
                Dan kalau seandainya… seandainya… kamu mau ngasih mas satu kesempatan lagi, mas yakin mas bakal jadi orang paling bahagia di dunia.
              </p>
            </div>

            {/* Section 5: Closing */}
            <div className="space-y-4 relative">
              <div className="absolute left-0 top-0 text-xl opacity-25">💗</div>
              <p className="text-lg md:text-xl text-foreground leading-relaxed font-light">
                Mas selalu ada di sini buat kamu. Selalu. Tolong jaga diri kamu baik-baik, dan semoga kamu selalu bahagia🫶🏻🖤
              </p>
            </div>
          </div>

          {/* Flower button section */}
          <div className="flex justify-center pt-12 pb-8">
            <button
              onClick={() => {
                setModelPath('/flower.glb')
                setShow3D(true)
              }}
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full font-light text-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105 border border-primary/30"
            >
              🌸 Ini bunga untuk kamu
            </button>
          </div>

          {/* Bottom decoration - with hearts */}
          <div className="flex justify-center items-center gap-6 pt-6">
            <span className="text-2xl opacity-50">♥️</span>
            <span className="text-2xl opacity-40">💗</span>
            <div className="text-3xl opacity-60">🫶🏻</div>
            <span className="text-2xl opacity-40">💗</span>
            <span className="text-2xl opacity-50">♥️</span>
          </div>
        </div>
      </div>

      {/* Flower 3D Viewer Modal */}
      <FlowerViewer 
        modelPath={modelPath}
        isOpen={show3D}
        onClose={() => setShow3D(false)}
      />

      {/* Animations */}
      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          5% {
            opacity: 0.4;
          }
          85% {
            opacity: 0.4;
          }
          100% {
            transform: translateY(-120vh) translateX(80px);
            opacity: 0;
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.7;
          }
        }
      `}</style>
    </main>
  )
}
