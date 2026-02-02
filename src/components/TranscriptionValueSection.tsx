'use client';

import { useState } from 'react';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// Action item example
const actionItemExample = [
  { responsabile: 'Mario Rossi', azione: 'Inviare report Q3 al cliente', scadenza: '15/01', stato: '⏳' },
  { responsabile: 'Anna Bianchi', azione: 'Contattare fornitore per preventivo', scadenza: '18/01', stato: '⏳' },
];

// Prompts
const prompts = {
  actionItems: `Analizza questa trascrizione ed estrai SOLO gli action items espliciti o impliciti.

Formato richiesto per ogni action item:
- RESPONSABILE: [nome o ruolo]
- AZIONE: [verbo + oggetto specifico]
- SCADENZA: [data se menzionata, altrimenti "TBD"]
- CONTESTO: [una riga che spiega perché]

Se qualcosa sembra un action item ma manca il responsabile, segnalalo come "DA ASSEGNARE".

Trascrizione:
"""
[INCOLLA TRASCRIZIONE]
"""`,
  followUp: `Genera un'email di follow-up per questa riunione.

Partecipanti: [nomi]
Data riunione: [data]
Oggetto riunione: [tema]

Action items emersi:
[lista degli action items]

L'email deve:
- Ringraziare per la partecipazione
- Riassumere le decisioni chiave in 2-3 righe
- Elencare gli action items con responsabili e scadenze
- Indicare la data del prossimo incontro (se definita)
- Tono professionale ma non formale`,
  summary: `Genera un riassunto di questa riunione per chi era assente.

Includi:
1. Contesto: di cosa si è discusso (2-3 righe)
2. Decisioni prese (elenco)
3. Cosa deve sapere chi legge
4. Action items che lo riguardano (se ce ne sono)

Il riassunto deve essere autosufficiente — chi legge non ha sentito la discussione.

"""
[TRASCRIZIONE]
"""`
};

type PromptKey = keyof typeof prompts;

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

export function TranscriptionValueSection() {
  return (
    <div className="space-y-12">
      {/* G.3.1 - Action items efficaci */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.3.1 — Action items efficaci: chi, cosa, quando</h3>
          <p className="text-[var(--text-secondary)]">
            Un action item mal formulato non verrà mai completato. &quot;Qualcuno deve occuparsi della cosa del cliente&quot; non è un action item, è un desiderio vago.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-5">
            <p className="font-semibold mb-4">Un action item efficace ha questi elementi</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <th className="text-left py-2 pr-4">Responsabile</th>
                    <th className="text-left py-2 px-4">Azione</th>
                    <th className="text-left py-2 px-4">Scadenza</th>
                    <th className="text-center py-2 pl-4">Stato</th>
                  </tr>
                </thead>
                <tbody>
                  {actionItemExample.map((item, idx) => (
                    <tr key={idx} className="border-b border-[var(--border-subtle)] last:border-0">
                      <td className="py-3 pr-4 font-medium text-[var(--accent-primary)]">{item.responsabile}</td>
                      <td className="py-3 px-4">{item.azione}</td>
                      <td className="py-3 px-4 text-[var(--text-muted)]">{item.scadenza}</td>
                      <td className="py-3 pl-4 text-center">{item.stato}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-6">
          <StaggerContainer className="grid md:grid-cols-3 gap-4">
            <StaggerItem>
              <div className="glass-card p-4 text-center h-full">
                <p className="font-bold text-[var(--accent-primary)] text-lg mb-2">CHI</p>
                <p className="text-sm text-[var(--text-muted)]">
                  Un nome specifico, non &quot;qualcuno&quot; o &quot;il team&quot;
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-4 text-center h-full">
                <p className="font-bold text-[var(--accent-primary)] text-lg mb-2">COSA</p>
                <p className="text-sm text-[var(--text-muted)]">
                  Un verbo concreto + oggetto specifico
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-4 text-center h-full">
                <p className="font-bold text-[var(--accent-primary)] text-lg mb-2">QUANDO</p>
                <p className="text-sm text-[var(--text-muted)]">
                  Una data precisa, o &quot;TBD&quot; se va definita
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </AnimatedSection>

        <AnimatedSection className="mt-4">
          <div className="warning-card">
            <p className="text-sm">
              <strong>La regola d&apos;oro:</strong> un action item senza responsabile chiaro non verrà mai fatto.
              Se durante la riunione non si è deciso chi fa qualcosa, quello non è un action item — è un punto aperto da chiarire.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* G.3.2 - Prompt action items */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.3.2 — Prompt per estrarre action items</h3>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt promptKey="actionItems" title="Prompt per estrarre action items" />
        </AnimatedSection>
      </div>

      {/* G.3.3 - Email di follow-up */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.3.3 — Generare email di follow-up</h3>
          <p className="text-[var(--text-secondary)]">
            Dopo aver estratto gli action items, generate l&apos;email di follow-up automaticamente.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt promptKey="followUp" title="Prompt per email di follow-up" />
        </AnimatedSection>
      </div>

      {/* G.3.4 - Riassunti per assenti */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.3.4 — Riassunti per chi era assente</h3>
          <p className="text-[var(--text-secondary)]">
            Per condividere con chi non era presente alla riunione.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt promptKey="summary" title="Prompt per riassunto" />
        </AnimatedSection>
      </div>
    </div>
  );
}
