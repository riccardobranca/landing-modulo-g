'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// Dedicated tools
const dedicatedTools = [
  {
    name: 'Fireflies.ai',
    feature: 'Bot che entra nelle call',
    free: 'Trascrizione illimitata, 800 min storage',
    languages: '60+ lingue incluso italiano',
    diarization: true,
  },
  {
    name: 'tl;dv',
    feature: 'Clip e highlights',
    free: 'Registrazioni illimitate, 10 riassunti AI/mese',
    languages: 'Zoom, Meet, Teams',
    diarization: true,
  },
  {
    name: 'Otter.ai',
    feature: 'Ottimizzato per inglese',
    free: '300 min/mese, max 30 min per conversazione',
    languages: 'Inglese ottimizzato',
    diarization: true,
  },
  {
    name: 'Notta.ai',
    feature: 'Buon supporto italiano',
    free: '120 min/mese, max 3 min per trascrizione',
    languages: '58 lingue',
    diarization: true,
  },
];

// Integrated features
const integratedFeatures = [
  {
    platform: 'Zoom AI Companion',
    features: ['Riassunti automatici', 'Risponde a domande sul contenuto'],
    requirement: 'Piano Zoom a pagamento',
  },
  {
    platform: 'Microsoft Teams Copilot',
    features: ['Riassunti, action items', 'Domande specifiche ("cosa ha detto Mario sul budget?")'],
    requirement: 'Licenze Microsoft 365 enterprise',
  },
  {
    platform: 'Google Meet con Gemini',
    features: ['Note AI automatiche'],
    requirement: 'Google Workspace con Gemini',
  },
];

// Manual workflow steps
const manualWorkflow = [
  { step: 1, title: 'Registrate', desc: 'Usate la funzione Record della piattaforma o OBS', icon: '🎙️' },
  { step: 2, title: 'Migliorate', desc: 'Adobe Podcast Enhance per pulire l\'audio', icon: '✨' },
  { step: 3, title: 'Trascrivete', desc: 'Whisper online o MacWhisper in locale', icon: '📝' },
  { step: 4, title: 'Analizzate', desc: 'Incollate in ChatGPT per action items', icon: '🔍' },
];

// Speaker diarization table
const diarizationTable = [
  { tool: 'Fireflies.ai', has: true, note: 'Identifica parlanti automaticamente' },
  { tool: 'Otter.ai', has: true, note: 'Può imparare a riconoscere voci' },
  { tool: 'tl;dv', has: true, note: 'Usa nomi dalla piattaforma video' },
  { tool: 'Notta.ai', has: true, note: 'Distingue fino a 10 parlanti' },
  { tool: 'Whisper base', has: false, note: 'Solo trascrizione, nessuna distinzione' },
];

// Accuracy issues
const accuracyIssues = [
  'Nomi propri, specialmente non comuni',
  'Termini tecnici di settore',
  'Numeri e cifre',
  'Accenti marcati o parlato veloce',
  'Audio di bassa qualità',
];

function ToolsComparison() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {dedicatedTools.map((tool) => (
        <div
          key={tool.name}
          className={`glass-card overflow-hidden transition-all ${selectedTool === tool.name ? 'ring-2 ring-[var(--accent-primary)]' : ''}`}
        >
          <button
            onClick={() => setSelectedTool(selectedTool === tool.name ? null : tool.name)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-[var(--bg-hover)] transition-colors"
          >
            <div>
              <p className="font-semibold">{tool.name}</p>
              <p className="text-sm text-[var(--text-muted)]">{tool.feature}</p>
            </div>
            <span className="text-[var(--accent-primary)] text-xl">
              {selectedTool === tool.name ? '−' : '+'}
            </span>
          </button>
          <AnimatePresence>
            {selectedTool === tool.name && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-0 border-t border-[var(--border-subtle)]">
                  <div className="grid sm:grid-cols-2 gap-4 mt-3">
                    <div>
                      <p className="text-xs font-medium text-[var(--text-muted)] mb-1">Piano gratuito</p>
                      <p className="text-sm text-[var(--text-secondary)]">{tool.free}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[var(--text-muted)] mb-1">Lingue</p>
                      <p className="text-sm text-[var(--text-secondary)]">{tool.languages}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className={tool.diarization ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]'}>
                      {tool.diarization ? '✓' : '✗'}
                    </span>
                    <span className="text-sm">Speaker diarization</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function TranscriptionSection() {
  return (
    <div className="space-y-12">
      {/* G.2.1 - Perché trascrivere */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.2.1 — Perché trascrivere con AI</h3>
          <p className="text-[var(--text-secondary)]">
            Le riunioni sono parte della vita lavorativa, ma spesso sono inefficienti.
            Prendere appunti divide l&apos;attenzione. Uscire senza ricordare chi doveva fare cosa è frustrante.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="success-card">
            <p className="font-medium mb-3">La trascrizione automatica risolve questi problemi</p>
            <ul className="space-y-2">
              <li className="flex gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-[var(--color-success)]">✓</span>
                Concentrarvi sulla conversazione invece che sugli appunti
              </li>
              <li className="flex gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-[var(--color-success)]">✓</span>
                Record completo e cercabile di tutto quello che è stato detto
              </li>
              <li className="flex gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-[var(--color-success)]">✓</span>
                Estrazione automatica degli action items
              </li>
              <li className="flex gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-[var(--color-success)]">✓</span>
                Condividere facilmente con chi era assente
              </li>
            </ul>
          </div>
        </AnimatedSection>
      </div>

      {/* G.2.2 - Tool dedicati */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.2.2 — Tool dedicati: confronto</h3>
          <p className="text-[var(--text-secondary)]">
            Questi servizi aggiungono un &quot;bot&quot; alla vostra videochiamata che registra e trascrive automaticamente.
            Cliccate per espandere i dettagli.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <ToolsComparison />
        </AnimatedSection>
      </div>

      {/* G.2.3 - Funzionalità integrate */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.2.3 — Funzionalità integrate nelle piattaforme</h3>
          <p className="text-[var(--text-secondary)]">
            Le piattaforme di videoconferenza hanno iniziato a includere AI nativa.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-3 gap-4">
          {integratedFeatures.map((platform) => (
            <StaggerItem key={platform.platform}>
              <div className="glass-card p-4 h-full">
                <p className="font-semibold text-[var(--accent-primary)] mb-3">{platform.platform}</p>
                <ul className="space-y-1 mb-3">
                  {platform.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-[var(--text-secondary)] flex gap-2">
                      <span className="text-[var(--color-success)]">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[var(--text-muted)] bg-[var(--bg-elevated)] rounded px-2 py-1">
                  {platform.requirement}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* G.2.4 - Workflow manuale */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.2.4 — Workflow manuale: registra → Whisper → ChatGPT</h3>
          <p className="text-[var(--text-secondary)]">
            Se preferite non usare tool esterni nelle call, o se dovete trascrivere audio già registrato.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-6">
            <div className="flex flex-wrap justify-center gap-4">
              {manualWorkflow.map((item, idx) => (
                <div key={item.step} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-dark)] flex items-center justify-center text-2xl shadow-lg">
                      {item.icon}
                    </div>
                    <p className="text-xs font-bold text-[var(--accent-primary)] mt-2">{item.title}</p>
                    <p className="text-[10px] text-[var(--text-muted)] text-center max-w-[90px] mt-1">{item.desc}</p>
                  </div>
                  {idx < manualWorkflow.length - 1 && (
                    <div className="text-2xl text-[var(--border-default)] mx-2">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-4">
          <div className="glass-card p-5">
            <p className="font-semibold mb-3">Dove usare Whisper</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="border-l-2 border-[var(--accent-primary)] pl-3">
                <p className="font-medium text-sm">Online (gratuito)</p>
                <p className="text-xs text-[var(--text-muted)]">whisper.ggerganov.com — carica file, ottieni testo</p>
              </div>
              <div className="border-l-2 border-[var(--accent-primary)] pl-3">
                <p className="font-medium text-sm">Mac (locale)</p>
                <p className="text-xs text-[var(--text-muted)]">MacWhisper — privacy totale, processing locale</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* G.2.5 - Speaker diarization table */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.2.5 — Quale tool supporta speaker diarization</h3>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-5 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]">
                  <th className="text-left py-2 pr-4">Tool</th>
                  <th className="text-center py-2 px-4">Diarization</th>
                  <th className="text-left py-2 pl-4">Note</th>
                </tr>
              </thead>
              <tbody>
                {diarizationTable.map((row) => (
                  <tr key={row.tool} className="border-b border-[var(--border-subtle)] last:border-0">
                    <td className="py-3 pr-4 font-medium">{row.tool}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={row.has ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]'}>
                        {row.has ? '✓' : '✗'}
                      </span>
                    </td>
                    <td className="py-3 pl-4 text-[var(--text-muted)]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>
      </div>

      {/* G.2.6 - Consenso e privacy */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.2.6 — Consenso e privacy</h3>
        </AnimatedSection>

        <AnimatedSection>
          <div className="warning-card">
            <p className="font-medium mb-2">Regola fondamentale: informate sempre prima di registrare</p>
            <p className="text-sm text-[var(--text-secondary)] mb-3">
              &quot;Questa riunione verrà registrata e trascritta con AI per generare riassunti e action items. Siete tutti d&apos;accordo?&quot;
            </p>
            <div className="bg-[var(--bg-elevated)] rounded-lg p-3 text-sm">
              <p className="font-medium mb-2">Dove finiscono i dati?</p>
              <ul className="space-y-1 text-[var(--text-muted)]">
                <li>• Tool cloud processano sui loro server — verificate dove (EU vs US)</li>
                <li>• Per meeting sensibili, considerate Whisper in locale (nessun dato inviato)</li>
                <li>• Verificate per quanto conservano i dati nelle policy</li>
              </ul>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* G.2.7 - Accuratezza */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.2.7 — Accuratezza: cosa aspettarsi</h3>
          <p className="text-[var(--text-secondary)]">
            Le trascrizioni AI non sono perfette. L&apos;accuratezza tipica è <strong>90-95%</strong>,
            che significa 5-10 errori ogni 100 parole.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="error-card">
            <p className="font-medium mb-3">Gli errori sono più frequenti con:</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {accuracyIssues.map((issue, idx) => (
                <div key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--color-warning)]">!</span>
                  {issue}
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-[var(--bg-elevated)] rounded-lg">
              <p className="text-sm font-medium">
                Regola pratica: rileggete sempre per verificare nomi, numeri e termini tecnici prima di condividere.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
