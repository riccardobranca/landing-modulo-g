import { AnimatedSection } from '@/components/AnimatedSection';
import { VoiceTechSection } from '@/components/VoiceTechSection';
import { TranscriptionSection } from '@/components/TranscriptionSection';
import { TranscriptionValueSection } from '@/components/TranscriptionValueSection';
import { VoiceModeSection } from '@/components/VoiceModeSection';
import { AudioLearningSection } from '@/components/AudioLearningSection';
import { InterviewSimulationSection } from '@/components/InterviewSimulationSection';

export default function ModuloG() {
  return (
    <main className="gradient-mesh min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-4">MODULO G</p>
            <h1 className="heading-hero mb-6">
              Voce e <span className="text-gradient">Audio</span> con l&apos;AI
            </h1>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              Trascrizione meeting, voice mode, simulazione colloqui e audio learning: come
              trasformare l&apos;AI vocale in un vantaggio competitivo per la vostra carriera.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* TL;DR */}
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="quote-block">
              <strong>TL;DR</strong> — L&apos;AI vocale combina riconoscimento vocale, comprensione
              del linguaggio e sintesi vocale. Usatela per trascrivere meeting e estrarre action
              items automaticamente, per voice mode quando avete le mani occupate, per trasformare
              documenti in podcast con NotebookLM, e soprattutto per simulare colloqui di lavoro
              prima dei veri colloqui.
            </div>
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-xl my-12" />

      {/* G.1 - Come funziona l'AI vocale */}
      <section id="tecnologia" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">G.1</p>
            <h2 className="heading-section mb-4">Come funziona l&apos;AI vocale</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Tre componenti lavorano insieme: speech-to-text (trascrizione), LLM (comprensione e
              risposta), text-to-speech (voce sintetica). Capire come funziona vi aiuta a usarla
              meglio.
            </p>
          </AnimatedSection>

          <VoiceTechSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* G.2 - Trascrizione meeting */}
      <section id="trascrizione" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">G.2</p>
            <h2 className="heading-section mb-4">Trascrizione meeting</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Stop appunti durante le call. Con la trascrizione automatica potete concentrarvi sulla
              discussione e avere un record completo e cercabile di tutto.
            </p>
          </AnimatedSection>

          <TranscriptionSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* G.3 - Estrarre valore dalle trascrizioni */}
      <section id="valore" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">G.3</p>
            <h2 className="heading-section mb-4">Estrarre valore dalle trascrizioni</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              La trascrizione da sola non basta. Il vero valore sta nell&apos;estrarre action items,
              generare email di follow-up e creare riassunti per chi era assente.
            </p>
          </AnimatedSection>

          <TranscriptionValueSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* G.4 - Voice mode */}
      <section id="voicemode" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">G.4</p>
            <h2 className="heading-section mb-4">Voice mode: parlare con l&apos;AI</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Mani occupate? Volete pensare ad alta voce? Il voice mode di ChatGPT, Gemini e Copilot
              vi permette di conversare naturalmente con l&apos;AI.
            </p>
          </AnimatedSection>

          <VoiceModeSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* G.5 - Audio learning */}
      <section id="audiolearning" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">G.5</p>
            <h2 className="heading-section mb-4">Audio learning: imparare ascoltando</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Trasformate qualsiasi documento in audio. NotebookLM genera &quot;podcast&quot; dai
              vostri documenti. Imparate mentre guidate, correte o fate le faccende.
            </p>
          </AnimatedSection>

          <AudioLearningSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* G.6 - Esercizio: Simulazione colloqui */}
      <section id="simulazione" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">G.6 — ESERCIZIO</p>
            <h2 className="heading-section mb-4">Simulazione colloqui di lavoro</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              L&apos;applicazione pratica che può cambiarvi la carriera. Usate il voice mode per
              simulare colloqui di lavoro completi, con feedback strutturato su come migliorare.
            </p>
          </AnimatedSection>

          <InterviewSimulationSection />
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 px-6 bg-[var(--bg-elevated)]">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="heading-subsection mb-6">Per approfondire</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card p-5">
                <h4 className="font-semibold mb-3 text-[var(--accent-primary)]">Tool di trascrizione</h4>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>
                    •{' '}
                    <a
                      href="https://fireflies.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Fireflies.ai
                    </a>{' '}
                    — Bot che entra nelle call
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://tldv.io"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      tl;dv
                    </a>{' '}
                    — Clip e highlights automatici
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://otter.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Otter.ai
                    </a>{' '}
                    — Ottimizzato per inglese
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://notta.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Notta.ai
                    </a>{' '}
                    — Buon supporto italiano
                  </li>
                </ul>
              </div>

              <div className="glass-card p-5">
                <h4 className="font-semibold mb-3 text-[var(--color-success)]">Audio learning</h4>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>
                    •{' '}
                    <a
                      href="https://notebooklm.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      NotebookLM
                    </a>{' '}
                    — Genera podcast dai documenti
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://elevenlabs.io"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      ElevenLabs Reader
                    </a>{' '}
                    — TTS ultra-realistico
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://speechify.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Speechify
                    </a>{' '}
                    — Leader TTS, integrazione browser
                  </li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="glass-card p-5">
                <h4 className="font-semibold mb-3 text-[var(--text-primary)]">Trascrizione locale</h4>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>
                    •{' '}
                    <a
                      href="https://whisper.ggerganov.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Whisper Online
                    </a>{' '}
                    — Gratuito, nel browser
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://goodsnooze.gumroad.com/l/macwhisper"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      MacWhisper
                    </a>{' '}
                    — Processing locale su Mac
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://podcast.adobe.com/enhance"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Adobe Podcast Enhance
                    </a>{' '}
                    — Pulisce l&apos;audio
                  </li>
                </ul>
              </div>

              <div className="glass-card p-5">
                <h4 className="font-semibold mb-3 text-[var(--color-warning)]">Voice mode</h4>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>
                    •{' '}
                    <a
                      href="https://chat.openai.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      ChatGPT Voice
                    </a>{' '}
                    — Plus $20/mese o Go $8/mese
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://gemini.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Gemini Live
                    </a>{' '}
                    — Solo app mobile
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://copilot.microsoft.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Copilot Voice
                    </a>{' '}
                    — Base gratuito
                  </li>
                </ul>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-[var(--text-muted)] mb-4">Fine Modulo G</p>
          <p className="text-[var(--text-secondary)]">
            Prossimo modulo: <strong>H — Excel e dati con l&apos;AI</strong>
          </p>
        </div>
      </footer>
    </main>
  );
}
