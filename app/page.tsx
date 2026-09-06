import SiteHeader from './site-header';
import HeroPlayer from './hero-player';
import FeatureGallery from './feature-gallery';
import PlatformDownloads from './platform-downloads';
import ProductTour from './product-tour';

export default function Home() {
return <>
<a className="skip-link" href="#main">Skip to content</a>
<SiteHeader/>
<main id="main">
<section className="hero wrap">
<div className="hero-product">
<div className="hero-message">
<div className="eyebrow"><span className="signal"/>FOR PROFESSIONAL AUDIO DESCRIBERS &amp; PRODUCTION TEAMS</div>
<h1 className="hero-headline"><span className="hero-category"><svg className="hero-ad-mark" viewBox="0 0 280 110" aria-hidden="true" focusable="false"><path fill="currentColor" fillRule="evenodd" d="M4 104 72 6h43v98H82V81H40l-15 23H4Zm54-48h24V22L58 56Zm67-50h39c34 0 53 19 53 49s-19 49-53 49h-39V6Zm32 27v44h8c13 0 21-8 21-22s-8-22-21-22h-8Z"/><path d="M220 8q26 47 0 94M242 8q26 47 0 94M264 8q26 47 0 94" fill="none" stroke="currentColor" strokeWidth="5"/></svg>Audio description.</span><span className="hero-promise">Less manual work.</span><span className="hero-care">The same care in every detail.</span></h1>
<p className="hero-lead">Find dialogue gaps, write with scene context, record narration and prepare your final delivery — in one workspace.</p>
<p className="hero-value">Spend more time shaping the words, timing and delivery that bring each scene to life.</p>
<div className="hero-actions"><PlatformDownloads/><a className="text-link" href="#workspace">Explore the workspace <span aria-hidden="true">↓</span></a></div>
<span className="availability">In development for Windows and Mac.</span>
</div>
<HeroPlayer src="/media/the-harbour.mp4"/>
</div>
</section>
<FeatureGallery/><section className="workspace-section wrap" id="workspace"><div className="section-label"><span>01 / THE WORKSPACE</span><span>FROM PICTURE TO FINISHED TRACK</span></div><div className="section-heading"><h2>Stay with the story.<br/><span>Keep everything in reach.</span></h2><p>Picture, script and timeline belong together. Move from finding a pause to shaping the description, without losing sight of the scene.</p></div><ProductTour/></section>


<section className="approach" id="approach"><div className="wrap">
<div className="section-label"><span>02 / THE DIFFERENCE</span><span>CRAFT FIRST. ASSISTANCE WHERE IT COUNTS.</span></div>
<div className="approach-heading"><h2>More than a caption.<br/><span>Part of the story.</span></h2><p>A good description knows what the audience can already hear, what they already know, and what matters next.</p></div>
<div className="approach-grid"><div className="editorial-image"><img src="/images/harbour.webp" alt="The woman on the pier, looking across the water toward the ferry." width="1672" height="941" loading="lazy"/><span>THE HARBOUR / DEMONSTRATION SCENE</span></div><div className="approach-points">
<article><span>01</span><div><h3>Context, beyond the frame.</h3><p>Optional AI drafting can draw on scene images or short video sequences, nearby dialogue and earlier descriptions. The starting point is the scene in context.</p></div></article>
<article><span>02</span><div><h3>Your judgment stays central.</h3><p>Suggestions are drafts. Edit the language, check the timing and approve each description yourself. Leave a gap open when the film needs space.</p></div></article>
<article><span>03</span><div><h3>Work your way.</h3><p>Write and record by hand, or use AI where it helps. Simplified mode keeps the focus on a fully manual workflow.</p></div></article>
</div></div>
<div className="buyer-value"><article><span className="eyebrow">FOR THE AUDIO DESCRIBER</span><h3>Put your time into the description.</h3><p>Automate gap detection and repeatable production steps. Keep the creative decisions — what to describe, how to say it and when to leave room — in your hands.</p></article><article><span className="eyebrow">FOR THE PRODUCTION TEAM</span><h3>Make unfinished work visible.</h3><p>Review text approval, missing recordings and timing problems in a single queue. Return directly to the cue that needs attention, then export mixed or AD-only audio and the timecoded script.</p></article></div>
</div></section>
<section className="practical wrap"><div><span className="eyebrow">BEFORE YOU BEGIN</span><h2>A few practical<br/>details.</h2></div><div className="practical-answers">
<details><summary>What is Narracue?<span aria-hidden="true">+</span></summary><p>Narracue is desktop audio description software for professional audio describers and production teams. Prepare editable timing blocks, write descriptions, record or generate narration, review cues and export audio and scripts. <a className="text-link" href="/audio-description-software">Explore the workflow and common questions →</a></p></details><details><summary>Do I need to use AI?<span aria-hidden="true">+</span></summary><p>No. Writing, recording, ducking and export work without an AI key. AI drafting, dictation and synthetic narration are optional tools.</p></details>
<details><summary>How do the AI features work?<span aria-hidden="true">+</span></summary><p>Connect your own API key from a supported provider. When you use an AI feature, the relevant content is sent to that provider. Provider usage is billed separately under their pricing and terms.</p></details>
<details><summary>When will Narracue be available?<span aria-hidden="true">+</span></summary><p>Narracue is coming soon for Windows and Mac. Neither version is available to download yet. A release date has not been announced.</p></details>
</div></section>
<section className="closing wrap" id="download"><span className="eyebrow">MADE FOR AUDIO DESCRIBERS</span><div><h2>Your next film.<br/>One workspace<span>.</span></h2><div className="closing-action"><PlatformDownloads/><span className="availability">Windows and Mac · Coming soon</span></div></div></section>
</main>
<footer className="wrap site-footer"><a className="wordmark" href="#">narracue.</a><a href="/audio-description-software">Audio description software guide</a><span className="footer-note">Ausland Teknologi · Norway<br/>© 2026 Narracue</span></footer>
</>;
}

