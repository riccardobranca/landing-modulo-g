'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// Why simulate
const whySimulate = [
  { title: 'Ridurre l\'ansia', desc: 'Arrivare avendo già "sentito" le domande riduce enormemente il nervosismo' },
  { title: 'Raffinare le risposte', desc: 'Pensare cosa dire è diverso dal dirlo. Parlando scoprite cosa funziona' },
  { title: 'Ricevere feedback', desc: 'L\'AI può analizzare le vostre risposte e suggerire miglioramenti' },
];

// Workflow steps
const workflowSteps = [
  { step: 1, action: 'Aprite ChatGPT in modalità TESTO' },
  { step: 2, action: 'Inviate il prompt di setup (sotto)' },
  { step: 3, action: 'Scrivete: "Ora passo al voice mode"' },
  { step: 4, action: 'Attivate il voice mode' },
  { step: 5, action: 'Dite: "Buongiorno, sono qui per il colloquio"' },
  { step: 6, action: 'Alla fine, tornate al testo per feedback' },
];

// Prompts
const prompts = {
  setup: `Devi simulare un colloquio di lavoro come HR interviewer.

IL TUO RUOLO:
- Sei un recruiter esperto che conduce un primo colloquio conoscitivo
- Fai domande professionali ma non aggressive
- Segui una struttura logica: presentazione, esperienze, competenze, motivazione, domande del candidato
- Fai 6-8 domande in totale
- Aspetta sempre la mia risposta prima di procedere
- Se una risposta è vaga, chiedi di approfondire

IL MIO BACKGROUND:
[Incollate qui un riassunto del vostro CV: esperienze principali, competenze, formazione]

LA POSIZIONE:
[Incollate qui l'annuncio di lavoro o descrivete il ruolo]

CONTESTO AGGIUNTIVO:
[Perché volete questo lavoro, punti di forza, possibili punti deboli]

Quando sarò in voice mode, inizia il colloquio presentandoti brevemente e facendo la prima domanda.`,
  feedback: `Il colloquio è terminato.

Dammi feedback strutturato:

1. PUNTI DI FORZA: Cosa ho fatto bene nelle mie risposte?

2. AREE DI MIGLIORAMENTO: Dove sono stato vago, prolisso, o poco convincente?

3. RISPOSTE DA RIFARE: Per quali domande specifiche dovrei preparare una risposta migliore?

4. IMPRESSIONE GENERALE: Se fossi un vero recruiter, quale sarebbe la tua impressione?

5. SUGGERIMENTI CONCRETI: Come posso prepararmi meglio?`,
  star: `Devo prepararmi per un colloquio. Aiutami a strutturare una risposta STAR per questa domanda:

"[domanda comportamentale]"

Ecco una situazione vera che posso usare:
[descrizione breve di cosa è successo]

Trasformala in una risposta STAR efficace:
- Situation: contesto in 2-3 frasi
- Task: il mio compito/obiettivo
- Action: cosa ho fatto IO concretamente
- Result: il risultato ottenuto (con numeri se possibile)

La risposta dovrebbe durare circa 2 minuti se detta ad alta voce.`,
};

type PromptKey = keyof typeof prompts;

// Interview types
const interviewTypes = [
  { type: 'HR classico', add: 'Focus su motivazione, fit culturale, aspettative (default)' },
  { type: 'Tecnico', add: 'Aggiungi: "Fai anche 2-3 domande tecniche su [competenza specifica]"' },
  { type: 'Comportamentale (STAR)', add: 'Aggiungi: "Usa il metodo STAR: chiedi esempi specifici di situazioni passate"' },
  { type: 'In inglese', add: 'Tutto in inglese + "The entire interview must be conducted in English"' },
  { type: 'Stressante', add: 'Aggiungi: "Simula un intervistatore più pressante: domande incalzanti"' },
];

// STAR method
const starMethod = [
  { letter: 'S', name: 'Situation', desc: 'Contesto in 2-3 frasi. Quando? Dove? Chi era coinvolto?' },
  { letter: 'T', name: 'Task', desc: 'Qual era il vostro compito o obiettivo specifico?' },
  { letter: 'A', name: 'Action', desc: 'Cosa avete fatto VOI concretamente? (Non "abbiamo", ma "ho")' },
  { letter: 'R', name: 'Result', desc: 'Qual è stato il risultato? Possibilmente con numeri.' },
];

// Behavioral questions to prepare
const behavioralQuestions = [
  'Mi racconti una volta in cui ha dovuto gestire un conflitto con un collega',
  'Mi parli di un fallimento e cosa ha imparato',
  'Un successo di cui è particolarmente orgoglioso',
  'Come gestisce lo stress e le deadline strette',
  'Un\'occasione in cui ha preso iniziativa',
  'Come ha gestito un feedback negativo',
];

// Errors to avoid
const errorsToAvoid = [
  { error: 'Interrompere per chiedere aiuto', fix: 'Sforzatevi di rispondere come in un colloquio vero. Il feedback arriverà dopo.' },
  { error: 'Dare prompt vocali troppo lunghi', fix: 'Il setup va fatto via testo. A voce l\'AI potrebbe non catturare tutto.' },
  { error: 'Fare una sola simulazione', fix: 'Fatene diverse, con tipi diversi. La ripetizione è il modo più efficace.' },
  { error: 'Saltare le domande scomode', fix: 'Gap nel CV, fallimenti: sono le domande per cui la preparazione conta di più.' },
];

// Troubleshooting
const troubleshooting = [
  { problem: 'Il microfono non funziona', solution: 'Verificate permessi browser/app. Provate con cuffie. Su mobile: controllate impostazioni App.' },
  { problem: 'L\'AI non capisce quello che dico', solution: 'Parlate più lentamente. Riducete rumore di fondo. Per parole tecniche, fate lo spelling.' },
  { problem: 'L\'AI non fa il ruolo dell\'intervistatore', solution: 'Verificate di aver dato il prompt di setup PRIMA di attivare la voce.' },
  { problem: 'Le domande sono troppo generiche', solution: 'Aggiungete più dettagli nel setup: settore, seniority, competenze dall\'annuncio.' },
  { problem: 'Mi sento ridicolo a parlare da solo', solution: 'È normale! L\'imbarazzo passa dopo 5 minuti. Nessuno vi giudica.' },
];

function CopyablePrompt({ promptKey, title }: { promptKey: PromptKey; title: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompts[promptKey]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card p-5">
      <div className="flex justify-between items-start mb-3">
        <p className="font-semibold">{title}</p>
        <button
          onClick={copyToClipboard}
          className="text-xs px-2 py-1 rounded bg-[var(--bg-elevated)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
        >
          {copied ? 'Copiato!' : 'Copia'}
        </button>
      </div>
      <pre className="code-block text-sm whitespace-pre-wrap">{prompts[promptKey]}</pre>
    </div>
  );
}

function TroubleshootingAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {troubleshooting.map((item, idx) => (
        <div key={idx} className="glass-card overflow-hidden">
          <button
            onClick={() => setOpen(open === idx ? null : idx)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-[var(--bg-hover)] transition-colors"
          >
            <span className="font-medium text-sm">{item.problem}</span>
            <span className="text-[var(--accent-primary)]">{open === idx ? '−' : '+'}</span>
          </button>
          <AnimatePresence>
            {open === idx && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-0 border-t border-[var(--border-subtle)]">
                  <p className="text-sm text-[var(--text-secondary)] mt-3">{item.solution}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function InterviewSimulationSection() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <AnimatedSection>
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white text-sm font-medium">
            ESERCIZIO
          </span>
          <span className="text-sm text-[var(--text-muted)]">30-45 min • Intermedio</span>
        </div>
        <p className="text-[var(--text-secondary)]">
          L&apos;esercizio principale del modulo: simulare un colloquio di lavoro completo usando il voice mode.
        </p>
      </AnimatedSection>

      {/* G.6.1 - Perché simulare */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.6.1 — Perché simulare i colloqui</h3>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-3 gap-4">
          {whySimulate.map((item) => (
            <StaggerItem key={item.title}>
              <div className="glass-card p-4 h-full">
                <p className="font-semibold text-[var(--accent-primary)] mb-2">{item.title}</p>
                <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection className="mt-4">
          <div className="warning-card">
            <p className="text-sm">
              <strong>Nota importante:</strong> La simulazione non sostituisce il colloquio reale.
              Lo stress di parlare con una persona vera è diverso. Ma vi permette di arrivarci preparati.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* G.6.2 - Workflow */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.6.2 — Il workflow corretto</h3>
          <p className="text-[var(--text-secondary)]">
            Il <strong>prompt di setup</strong> va dato via testo (è lungo e strutturato).
            La <strong>simulazione vera</strong> si fa in voice mode.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-6">
            <div className="flex flex-wrap justify-center gap-3">
              {workflowSteps.map((item, idx) => (
                <div key={item.step} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-dark)] flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {item.step}
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)] text-center max-w-[100px] mt-2">{item.action}</p>
                  </div>
                  {idx < workflowSteps.length - 1 && (
                    <div className="text-xl text-[var(--border-default)] mx-1">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* G.6.3 - Setup prompt */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.6.3 — Prompt di setup per l&apos;intervistatore AI</h3>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt promptKey="setup" title="Prompt di setup (da dare via TESTO)" />
        </AnimatedSection>
      </div>

      {/* G.6.4 - Interview types */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.6.4 — Tipi di colloquio</h3>
          <p className="text-[var(--text-secondary)]">
            Adattate il prompt per simulare diversi tipi di colloquio.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="space-y-3">
            {interviewTypes.map((item) => (
              <div key={item.type} className="glass-card p-4">
                <p className="font-semibold text-[var(--accent-primary)]">{item.type}</p>
                <p className="text-sm text-[var(--text-muted)] mt-1">{item.add}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>

      {/* G.6.5 - STAR method */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.6.5 — Il metodo STAR per le domande comportamentali</h3>
          <p className="text-[var(--text-secondary)]">
            Le domande &quot;Mi racconti una volta in cui...&quot; richiedono risposte strutturate.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mb-6">
          <StaggerContainer className="grid sm:grid-cols-4 gap-4">
            {starMethod.map((item) => (
              <StaggerItem key={item.letter}>
                <div className="glass-card p-4 text-center h-full">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-dark)] text-white font-bold text-xl flex items-center justify-center mx-auto mb-2">
                    {item.letter}
                  </div>
                  <p className="font-semibold text-sm">{item.name}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-2">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </AnimatedSection>

        <AnimatedSection className="mb-6">
          <div className="glass-card p-5">
            <p className="font-semibold mb-4">Domande comportamentali da preparare</p>
            <ul className="space-y-2">
              {behavioralQuestions.map((q, idx) => (
                <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--accent-primary)]">{idx + 1}.</span>
                  &quot;{q}&quot;
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt promptKey="star" title="Prompt per preparare risposte STAR" />
        </AnimatedSection>
      </div>

      {/* G.6.6 - Feedback */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.6.6 — Feedback post-simulazione</h3>
          <p className="text-[var(--text-secondary)]">
            Dopo la simulazione, tornate al testo e chiedete feedback strutturato.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt promptKey="feedback" title="Prompt per feedback" />
        </AnimatedSection>
      </div>

      {/* G.6.7 - Errori */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.6.7 — Errori da evitare</h3>
        </AnimatedSection>

        <AnimatedSection>
          <div className="error-card">
            <div className="grid sm:grid-cols-2 gap-4">
              {errorsToAvoid.map((item) => (
                <div key={item.error}>
                  <p className="text-sm font-medium text-[var(--color-error)]">✗ {item.error}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{item.fix}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Troubleshooting */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">Troubleshooting</h3>
        </AnimatedSection>

        <AnimatedSection>
          <TroubleshootingAccordion />
        </AnimatedSection>
      </div>

      {/* Expected result */}
      <AnimatedSection>
        <div className="success-card">
          <p className="font-medium mb-3">Risultato atteso</p>
          <p className="text-sm text-[var(--text-secondary)]">
            Dopo questo esercizio sarete in grado di: rispondere a domande standard senza esitare,
            usare il metodo STAR per le domande comportamentali, ricevere feedback sulla chiarezza,
            e identificare le aree dove prepararvi di più.
          </p>
        </div>
      </AnimatedSection>
    </div>
  );
}
