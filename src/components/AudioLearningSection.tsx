'use client';

import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// NotebookLM steps
const notebookLMSteps = [
  { step: 1, action: 'Andate su notebooklm.google.com' },
  { step: 2, action: 'Create un nuovo notebook' },
  { step: 3, action: 'Caricate documenti (PDF, Docs, siti web)' },
  { step: 4, action: 'Cliccate su "Audio Overview"' },
  { step: 5, action: 'Aspettate: genera audio di 10-20 minuti' },
];

// What Audio Overview does
const audioOverviewFeatures = [
  'Riassumono i punti chiave del documento',
  'Discutono le implicazioni',
  'Fanno domande retoriche per aiutare la comprensione',
  'Usano un tono divulgativo e accessibile',
];

// When to use NotebookLM
const notebookLMUseCases = [
  'Paper accademici che non avete tempo di leggere',
  'Report lunghi da "digerire" mentre fate altro',
  'Documentazione tecnica da capire meglio',
  'Preparazione a riunioni: caricate i documenti e ascoltate il riassunto',
];

// NotebookLM limits
const notebookLMLimits = [
  'Solo in inglese (documenti italiani vengono tradotti)',
  'Non potete personalizzare molto il formato',
  'A volte semplifica troppo contenuti tecnici',
  'Richiede un account Google',
];

// TTS Alternatives
const ttsAlternatives = [
  {
    name: 'ElevenLabs Reader',
    desc: 'Voci ultra-realistiche, decine di voci disponibili',
    cost: 'Free limitato, Pro $5/mese',
    url: 'elevenlabs.io',
  },
  {
    name: 'Speechify',
    desc: 'Leader TTS, integrazione browser, velocità regolabile',
    cost: 'Free limitato, Premium ~$140/anno',
    url: 'speechify.com',
  },
];

// Native TTS options
const nativeTTS = [
  { platform: 'iPhone/iPad', path: 'Impostazioni → Accessibilità → Contenuto letto ad alta voce → Leggi selezione' },
  { platform: 'Android', path: 'Impostazioni → Accessibilità → Text-to-speech' },
  { platform: 'Mac', path: 'Seleziona testo, tasto destro, "Voce" → "Avvia lettura"' },
  { platform: 'Windows', path: 'Narrator o Immersive Reader in Edge' },
];

// When audio learning works
const worksWell = [
  'Contenuti informativi/divulgativi',
  'Ripassare cose già studiate',
  '"Primo passaggio" su materiale nuovo',
  'Lunghi trasferimenti o attività manuali',
];

const worksLess = [
  'Contenuti molto tecnici che richiedono concentrazione',
  'Testi con molti numeri, tabelle, grafici',
  'Studio approfondito (vi perderete dettagli)',
  'Contenuti che richiedono prendere appunti',
];

export function AudioLearningSection() {
  return (
    <div className="space-y-12">
      {/* Intro */}
      <AnimatedSection>
        <div className="quote-block">
          Quando non potete leggere (in macchina, correndo, facendo le faccende), potete ascoltare.
          L&apos;AI ha reso possibile trasformare qualsiasi documento in audio di qualità.
        </div>
      </AnimatedSection>

      {/* G.5.1 - NotebookLM Audio Overview */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.5.1 — NotebookLM Audio Overview</h3>
          <p className="text-[var(--text-secondary)]">
            NotebookLM di Google genera &quot;podcast&quot; dai vostri documenti. Non è text-to-speech monotono, ma una vera
            conversazione tra due &quot;host&quot; che discutono il contenuto.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4">Come funziona</p>
              <ol className="space-y-3">
                {notebookLMSteps.map((item) => (
                  <li key={item.step} className="flex gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">
                      {item.step}
                    </span>
                    <span className="text-[var(--text-secondary)]">{item.action}</span>
                  </li>
                ))}
              </ol>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4">Il risultato: due voci sintetiche che...</p>
              <ul className="space-y-2">
                {audioOverviewFeatures.map((feature, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--accent-primary)]">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection className="mt-6">
          <div className="glass-card p-5">
            <p className="font-semibold mb-4">Quando usarlo</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {notebookLMUseCases.map((useCase, idx) => (
                <div key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--color-success)]">✓</span>
                  {useCase}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-4">
          <div className="warning-card">
            <p className="font-medium mb-3">Limiti</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {notebookLMLimits.map((limit, idx) => (
                <div key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--color-warning)]">!</span>
                  {limit}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* G.5.2 - Alternative TTS */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.5.2 — Alternative per text-to-speech</h3>
          <p className="text-[var(--text-secondary)]">
            Se volete semplicemente &quot;farvi leggere&quot; un testo senza il formato podcast.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 gap-6 mb-6">
          {ttsAlternatives.map((alt) => (
            <StaggerItem key={alt.name}>
              <div className="glass-card p-5 h-full">
                <p className="font-semibold text-[var(--accent-primary)]">{alt.name}</p>
                <p className="text-sm text-[var(--text-secondary)] mt-2">{alt.desc}</p>
                <div className="mt-3 flex justify-between items-center">
                  <span className="text-xs text-[var(--text-muted)]">{alt.cost}</span>
                  <span className="text-xs bg-[var(--bg-elevated)] rounded px-2 py-1">{alt.url}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection>
          <div className="glass-card p-5">
            <p className="font-semibold mb-4">Funzionalità native dei dispositivi (gratuite)</p>
            <div className="space-y-3">
              {nativeTTS.map((item) => (
                <div key={item.platform} className="flex gap-4 text-sm border-b border-[var(--border-subtle)] pb-2 last:border-0">
                  <span className="font-medium min-w-[100px]">{item.platform}</span>
                  <span className="text-[var(--text-muted)]">{item.path}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-3">
              Queste opzioni sono gratuite ma con voci meno naturali.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* G.5.3 - When audio learning works */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">G.5.3 — Quando audio learning funziona meglio</h3>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4 text-[var(--color-success)]">Funziona bene per:</p>
              <ul className="space-y-2">
                {worksWell.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-success)]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass-card p-5 h-full border-l-4 border-l-[var(--color-warning)]">
              <p className="font-semibold mb-4 text-[var(--color-warning)]">Funziona meno bene per:</p>
              <ul className="space-y-2">
                {worksLess.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-warning)]">!</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection className="mt-4">
          <div className="success-card">
            <p className="text-sm">
              <strong>Consiglio pratico:</strong> Usate l&apos;audio learning per il &quot;primo passaggio&quot; o per ripassare,
              poi tornate al testo per i dettagli importanti.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
