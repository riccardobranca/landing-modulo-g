'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// Why use voice mode
const voiceModeReasons = [
  'Mani occupate',
  'Pensare ad alta voce',
  'Conversazione più naturale',
  'Simulare dialoghi (come colloqui)',
];

// Setup instructions
const setupInstructions = {
  chatgpt: {
    name: 'ChatGPT Voice',
    platforms: 'iOS, Android, Desktop, Web',
    steps: [
      'Aprite l\'app o chat.openai.com',
      'Cercate l\'icona onda sonora o cuffie',
      'Toccate/cliccate per attivare',
      'Concedete accesso al microfono',
      'Parlate normalmente',
    ],
  },
  gemini: {
    name: 'Gemini Live',
    platforms: 'iOS, Android (solo app mobile)',
    steps: [
      'Aprite l\'app Gemini mobile',
      'Toccate l\'icona onda o "Live"',
      'Iniziate a parlare',
      'Potete interrompere mentre parla!',
    ],
  },
  copilot: {
    name: 'Microsoft Copilot',
    platforms: 'iOS, Android, Windows 11',
    steps: [
      'Mobile: toccate icona microfono',
      'Windows: Win + C poi microfono',
      'Parlate normalmente',
    ],
  },
};

type SetupKey = keyof typeof setupInstructions;

// Can do / Can't do
const canDo = [
  'Conversazioni naturali, brainstorming',
  'Rispondere a domande, spiegare concetti',
  'Simulare dialoghi (colloqui, presentazioni)',
  'Praticare lingue straniere',
  'Generare idee, discutere problemi',
];

const cantDo = [
  'Scrivere e eseguire codice (non vedete cosa fa)',
  'Lavorare con file durante la conversazione',
  'Output lungo e strutturato (liste, tabelle)',
  'Revisione e modifica di documenti',
];

// Voice vs Text comparison
const voiceVsText = [
  { situazione: 'Brainstorming e ideazione', voice: true, text: false },
  { situazione: 'Mani occupate (guida, cucina)', voice: true, text: false },
  { situazione: 'Simulazione dialoghi', voice: true, text: false },
  { situazione: 'Pratica lingue', voice: true, text: false },
  { situazione: 'Pensare ad alta voce', voice: true, text: false },
  { situazione: 'Codice e programmazione', voice: false, text: true },
  { situazione: 'Documenti e analisi', voice: false, text: true },
  { situazione: 'Output strutturato (liste, tabelle)', voice: false, text: true },
  { situazione: 'Riferimenti precisi (numeri, nomi)', voice: false, text: true },
  { situazione: 'Privacy in luoghi pubblici', voice: false, text: true },
];

// Costs
const costs = [
  { platform: 'ChatGPT Voice', cost: 'Plus $20/mese o Go $8/mese (limiti)', note: 'Limiti generosi' },
  { platform: 'Gemini Live', cost: 'Google AI Pro $19.99/mese', note: 'Richiede abbonamento' },
  { platform: 'Copilot Voice', cost: 'Base gratuito, Pro $20/mese', note: 'Funzionalità avanzate richiedono Pro' },
];

function SetupTabs() {
  const [active, setActive] = useState<SetupKey>('chatgpt');

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {(Object.keys(setupInstructions) as SetupKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`tab-button text-sm ${active === key ? 'active' : ''}`}
          >
            {setupInstructions[key].name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <div className="glass-card p-5">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="font-semibold text-[var(--accent-primary)]">{setupInstructions[active].name}</p>
                <p className="text-xs text-[var(--text-muted)]">{setupInstructions[active].platforms}</p>
              </div>
            </div>
            <ol className="space-y-2">
              {setupInstructions[active].steps.map((step, idx) => (
                <li key={idx} className="flex gap-3 text-sm">
                  <span className="w-5 h-5 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-[var(--text-secondary)]">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function VoiceModeSection() {
  return (
    <div className="space-y-12">
      {/* G.4.1 - Cos'è e quando usarlo */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.4.1 — Cos&apos;è e quando usarlo</h3>
          <p className="text-[var(--text-secondary)]">
            Il voice mode vi permette di parlare con l&apos;AI invece di scrivere, e di ricevere risposte vocali.
            È come fare una telefonata con un assistente AI.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-5">
            <p className="font-semibold mb-4">Perché usarlo?</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {voiceModeReasons.map((reason, idx) => (
                <div key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--accent-primary)]">•</span>
                  {reason}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* G.4.2 - Setup */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.4.2 — Setup su ChatGPT, Gemini, Copilot</h3>
          <p className="text-[var(--text-secondary)]">
            Come attivare il voice mode su ogni piattaforma.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <SetupTabs />
        </AnimatedSection>
      </div>

      {/* G.4.3 - Can do / Can't do */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.4.3 — Cosa può fare e cosa NON può fare</h3>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4 text-[var(--color-success)]">Può fare</p>
              <ul className="space-y-2">
                {canDo.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-success)]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass-card p-5 h-full border-l-4 border-l-[var(--color-error)]">
              <p className="font-semibold mb-4 text-[var(--color-error)]">NON può fare (o fa peggio)</p>
              <ul className="space-y-2">
                {cantDo.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-error)]">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* G.4.4 - Voice vs testo */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.4.4 — Voice vs testo: quando usare cosa</h3>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-5 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]">
                  <th className="text-left py-2 pr-4">Situazione</th>
                  <th className="text-center py-2 px-4">Voice</th>
                  <th className="text-center py-2 pl-4">Testo</th>
                </tr>
              </thead>
              <tbody>
                {voiceVsText.map((row, idx) => (
                  <tr key={idx} className="border-b border-[var(--border-subtle)] last:border-0">
                    <td className="py-3 pr-4">{row.situazione}</td>
                    <td className="py-3 px-4 text-center">
                      {row.voice && <span className="text-[var(--color-success)]">✓</span>}
                    </td>
                    <td className="py-3 pl-4 text-center">
                      {row.text && <span className="text-[var(--color-success)]">✓</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-4">
          <div className="success-card">
            <p className="text-sm">
              <strong>Regola pratica:</strong> Usate il voice mode per l&apos;interazione, poi passate al testo per l&apos;output strutturato.
              &quot;Discutiamo le idee a voce, poi mi scrivi un riassunto.&quot;
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* G.4.5 - Costi e limiti */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.4.5 — Costi e limiti</h3>
        </AnimatedSection>

        <AnimatedSection>
          <StaggerContainer className="grid md:grid-cols-3 gap-4">
            {costs.map((item) => (
              <StaggerItem key={item.platform}>
                <div className="glass-card p-4 h-full text-center">
                  <p className="font-semibold text-[var(--accent-primary)]">{item.platform}</p>
                  <p className="text-sm font-medium mt-2">{item.cost}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{item.note}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </AnimatedSection>

        <AnimatedSection className="mt-4">
          <p className="text-sm text-[var(--text-muted)] text-center">
            I costi sono simili tra le piattaforme. La scelta dipende più da quale ecosistema usate già.
          </p>
        </AnimatedSection>
      </div>
    </div>
  );
}
