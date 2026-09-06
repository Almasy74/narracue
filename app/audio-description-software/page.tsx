import PlatformDownloads from '../platform-downloads';
import { pageMetadata, StructuredData, breadcrumbs } from '../seo';

export const metadata = pageMetadata('Audio Description Software: Workflow & Features | Narracue', 'Explore Narracue for audio description: editable timing blocks, optional AI drafts, recorded or synthetic voices, ducking, review and audio delivery.', '/audio-description-software');

const answers = [
  ['What is Narracue?', 'Narracue is desktop audio description software for professional audio describers and production teams. It brings the film, timed description blocks, writing, narration, audio ducking and review into one workspace. It is coming soon for Windows and Mac.'],
  ['What is audio description?', 'Audio description is narration that communicates visual information to people who are blind or have low vision. In a film, descriptions are timed around dialogue and important sounds. The writer chooses which actions, expressions, settings and other visual details help the audience follow the story.'],
  ['How does Narracue reduce manual preparation?', 'Narracue can find dialogue gaps and create timed description blocks. You can adjust their timing, add new blocks or remove them. A detected gap is a starting point: the audio describer decides whether it should contain narration or remain open for the soundtrack.'],
  ['Does Narracue write the descriptions automatically?', 'AI drafting is optional. It can suggest a first draft using scene context, which you can edit and approve. You can also write every description yourself. The final wording, relevance and fit with the film remain editorial decisions.'],
  ['Can I record my own voice?', 'Yes. You can record your own narration or use optional synthetic speech. Listen to the narration with the film, check its duration against the available time and refine the wording or delivery before approving it.'],
  ['Can I control the audio mix?', 'Automatic ducking lowers the film audio under narration. You can adjust levels and transitions so that dialogue, music and important sounds retain their impact. When a mix is not required, export an AD-only timed narration track instead.'],
  ['What does the review queue check?', 'The review queue helps identify unapproved text, missing audio and timing issues. These checks support the production process; they do not replace a final listen or the audio describer’s judgment about accuracy, language and the film’s rhythm.'],
  ['What can I deliver for cinema or another production workflow?', 'Narracue can export a mixed track or a separate AD-only timed track, with silence between narration cues. It also exports timecoded scripts. The required output depends on the client and playback system; confirm their specifications before delivery.'],
  ['Does Narracue require AI subscriptions or API keys?', 'Manual writing, recording, ducking and export work without an AI key. Optional AI features use supported external providers with your own API key. Relevant content is sent to the provider when you use those features, and provider usage is billed separately.'],
  ['When will Narracue be available?', 'Narracue is coming soon for Windows and Mac. Neither version is available to download yet. A release date has not been announced.'],
  ['How much does Narracue cost?', 'Launch pricing has not been announced. Optional external AI providers bill their usage separately.'],
];

export default function SoftwareGuide() {
  return <>
    <StructuredData data={breadcrumbs('Audio description software', '/audio-description-software')}/>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header wrap"><a className="wordmark" href="/" aria-label="Narracue home">narracue<span className="brand-dot">.</span></a><nav aria-label="Main navigation"><a href="/export-delivery">Export &amp; delivery</a><a className="nav-download" href="/#download">Coming soon ↗</a></nav></header>
    <main id="main" className="delivery-main wrap">
      <a className="back-link" href="/">← Narracue home</a>
      <div className="delivery-intro"><span className="eyebrow">PRODUCT GUIDE</span><h1>Audio description software.<br/><span>From the first cue to delivery.</span></h1><p>Find out how Narracue supports preparation, writing, narration and review — while keeping the creative decisions with the audio describer.</p></div>
      <figure className="delivery-picture"><img src="/images/workspace.webp" width="1600" height="1000" alt="Narracue with a film preview, editable description blocks and a script editor in one desktop workspace." loading="lazy"/><figcaption>The Narracue workspace</figcaption></figure>
      {answers.map(([question, answer]) => <section className="delivery-section" key={question}><h2>{question}</h2><div><p>{answer}</p>{question.startsWith('What can I deliver') && <a className="text-link" href="/export-delivery">See audio formats, loudness settings and script exports →</a>}</div></section>)}
      <div className="delivery-cta"><p>Explore the <a className="text-link" href="/#features">seven core features</a>. Narracue is coming soon for Windows and Mac.</p><PlatformDownloads/></div>
    </main>
    <footer className="site-footer wrap"><a className="wordmark" href="/">narracue.</a><span>Ausland Teknologi · Norway</span></footer>
  </>;
}
