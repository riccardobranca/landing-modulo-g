'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// Three components
const voiceComponents = [
  {
    abbr: 'STT',
    name: 'Speech-to-Text',
    desc: 'Trasforma l\'audio parlato in testo scritto',
    example: 'Whisper di OpenAI',
    icon: '🎤',
  },
  {
    abbr: 'LLM',
    name: 'Large Language Model',
    desc: 'Il "cervello" che capisce e genera risposte',
    example: 'GPT-4, Claude, Gemini',
    icon: '🧠',
  },
  {
    abbr: 'TTS',
    name: 'Text-to-Speech',
    desc: 'Trasforma il testo in audio parlato',
    example: 'ElevenLabs',
    icon: '🔊',
  },
];

// Voice mode steps
const voiceModeSteps = [
  { step: 1, action: 'Voi parlate', desc: 'Audio catturato dal microfono', arrow: '→' },
  { step: 2, action: 'STT', desc: 'Audio convertito in testo', arrow: '→' },
  { step: 3, action: 'LLM', desc: 'Genera risposta testuale', arrow: '→' },
  { step: 4, action: 'TTS', desc: 'Testo letto ad alta voce', arrow: '' },
];

// Speaker diarization example
const diarizationExample = [
  { speaker: 'Speaker 1', text: 'Buongiorno a tutti, iniziamo la riunione.' },
  { speaker: 'Speaker 2', text: 'Sì, volevo aggiornare sul progetto Alpha.' },
  { speaker: 'Speaker 1', text: 'Perfetto, vai pure.' },
];

// Voice cloning uses
const cloningUses = {
  legitimate: [
    'Doppiaggio e localizzazione (attore che "parla" altre lingue)',
    'Accessibilità (persone che hanno perso la voce)',
    'Contenuti personalizzati',
  ],
  risks: [
    'Truffe vocali (falso capo che chiede bonifico)',
    'Audio falsi per diffamazione',
    'Disinformazione',
  ],
};

// Defense tips
const defenseTips = [
  'Mai fidarsi solo di una voce per decisioni importanti',
  'Verificare con altro canale (messaggio, email, altra chiamata)',
  'Essere scettici verso audio "sensazionali" online',
];

// Music generation tools
const musicTools = [
  { name: 'Suno', desc: 'Genera canzoni complete da descrizioni testuali' },
  { name: 'Udio', desc: 'Alternativa per generazione musicale' },
  { name: 'ElevenLabs Sound Effects', desc: 'Effetti sonori da descrizioni' },
];

function VoiceModeWorkflow() {
  return (
    <div className="py-6">
      <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap">
        {voiceModeSteps.map((item, idx) => (
          <div key={item.step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-dark)] flex items-center justify-center text-white font-bold shadow-lg">
                <span className="text-sm md:text-base">{item.action}</span>
              </div>
              <p className="text-[10px] md:text-xs text-[var(--text-muted)] text-center max-w-[80px] mt-2">{item.desc}</p>
            </div>
            {item.arrow && (
              <div className="text-2xl text-[var(--accent-primary)] mx-2">{item.arrow}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function VoiceCloningAccordion() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <div className="glass-card overflow-hidden">
        <button
          onClick={() => setOpen(open === 'legit' ? null : 'legit')}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-[var(--bg-hover)] transition-colors"
        >
          <span className="font-medium text-[var(--color-success)]">Usi legittimi</span>
          <span className="text-[var(--accent-primary)]">{open === 'legit' ? '−' : '+'}</span>
        </button>
        <AnimatePresence>
          {open === 'legit' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 border-t border-[var(--border-subtle)]">
                <ul className="space-y-2 mt-3">
                  {cloningUses.legitimate.map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                      <span className="text-[var(--color-success)]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="glass-card overflow-hidden border-l-4 border-l-[var(--color-error)]">
        <button
          onClick={() => setOpen(open === 'risks' ? null : 'risks')}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-[var(--bg-hover)] transition-colors"
        >
          <span className="font-medium text-[var(--color-error)]">Rischi</span>
          <span className="text-[var(--accent-primary)]">{open === 'risks' ? '−' : '+'}</span>
        </button>
        <AnimatePresence>
          {open === 'risks' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 border-t border-[var(--border-subtle)]">
                <ul className="space-y-2 mt-3">
                  {cloningUses.risks.map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                      <span className="text-[var(--color-error)]">✗</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function VoiceTechSection() {
  return (
    <div className="space-y-12">
      {/* G.1.1 - I tre componenti */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.1.1 — I tre componenti: STT, TTS, LLM</h3>
          <p className="text-[var(--text-secondary)]">
            L&apos;AI vocale si basa su tre tecnologie distinte che lavorano insieme.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {voiceComponents.map((comp) => (
            <StaggerItem key={comp.abbr}>
              <div className="glass-card p-5 h-full text-center">
                <div className="text-4xl mb-3">{comp.icon}</div>
                <p className="font-bold text-[var(--accent-primary)] text-xl mb-1">{comp.abbr}</p>
                <p className="font-medium text-sm mb-2">{comp.name}</p>
                <p className="text-sm text-[var(--text-muted)] mb-3">{comp.desc}</p>
                <p className="text-xs bg-[var(--bg-elevated)] rounded px-2 py-1 inline-block">
                  Es: {comp.example}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* G.1.2 - Come funziona il voice mode */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.1.2 — Come funziona il voice mode</h3>
          <p className="text-[var(--text-secondary)]">
            Quando usate il voice mode di ChatGPT, Gemini o Copilot, succedono tre cose in sequenza rapidissima.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-6">
            <p className="font-semibold mb-4 text-center">Il ciclo del voice mode</p>
            <VoiceModeWorkflow />
            <p className="text-center text-sm text-[var(--text-muted)] mt-4">
              Il modello non &quot;sente&quot; davvero la vostra voce — la converte in testo e lavora su quello.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* G.1.3 - Speaker diarization */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.1.3 — Speaker diarization: chi sta parlando?</h3>
          <p className="text-[var(--text-secondary)]">
            Quando trascrivete una riunione con più persone, la <strong>speaker diarization</strong> distingue chi sta parlando
            analizzando le caratteristiche vocali.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-5">
            <p className="font-semibold mb-4">Esempio di trascrizione con speaker diarization</p>
            <div className="space-y-2 bg-[var(--bg-elevated)] rounded-lg p-4 font-mono text-sm">
              {diarizationExample.map((line, idx) => (
                <div key={idx}>
                  <span className="text-[var(--accent-primary)] font-bold">{line.speaker}:</span>{' '}
                  <span className="text-[var(--text-secondary)]">{line.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-[var(--bg-elevated)] rounded-lg">
              <p className="text-sm text-[var(--text-muted)]">
                <strong>Importante:</strong> Non tutti i tool includono speaker diarization. Senza, otterrete un unico blocco di testo senza distinzione tra chi parla.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* G.1.4 - Voice cloning */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.1.4 — Voice cloning: opportunità e rischi</h3>
          <p className="text-[var(--text-secondary)]">
            La possibilità di replicare la voce di una persona specifica con pochi secondi di audio.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <VoiceCloningAccordion />
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4">Come difendersi</p>
              <ol className="space-y-3">
                {defenseTips.map((tip, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-sm text-[var(--text-secondary)]">{tip}</span>
                  </li>
                ))}
              </ol>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* G.1.5 - Generazione musica e audio */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.1.5 — Generazione musica e audio</h3>
          <p className="text-[var(--text-secondary)]">
            Esistono anche strumenti che generano musica e suoni da zero. Non sono il focus del modulo, ma è utile sapere che esistono.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid sm:grid-cols-3 gap-4">
            {musicTools.map((tool) => (
              <div key={tool.name} className="glass-card p-4 text-center">
                <p className="font-semibold text-[var(--accent-primary)]">{tool.name}</p>
                <p className="text-xs text-[var(--text-muted)] mt-2">{tool.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
