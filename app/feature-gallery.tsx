'use client';
import { useEffect, useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, type CarouselApi } from '@/components/ui/carousel';
const features = [
{title:'Automatic blocks. Flexible timing.',text:'Find dialogue gaps automatically. Adjust, add or remove description blocks to follow the scene — and leave space when the soundtrack should speak for itself.',image:'workspace',style:'wide',alt:'Narracue film preview and editable description blocks on the timeline.'},
{title:'An AI first draft. Your final words.',text:'Start with an optional draft informed by scene context and audio-description craft. Edit every word to fit the story and your own style.',image:'feature-ai',style:'portrait',alt:'Actual AI assistance panel with editorial instructions, available context and Draft with AI controls.'},
{title:'Speak your descriptions. Refine with AI.',text:'Dictate all your descriptions instead of typing. Use AI to correct dictation errors and refine the wording, then review and edit every change. Less time at the keyboard. More time with the scene.',image:'feature-timing',style:'portrait',alt:'Narracue description editor with the Raw Text (Dictation) section beneath the editable description.'},
{title:'Make every word fit.',text:'Write against the available time. Check generated speech duration and refine the wording before it runs into the dialogue.',image:'feature-timing',style:'portrait',alt:'Description editor showing a seven-second window, word count and editable manuscript.'},
{title:'Record your voice. Or generate one.',text:'Record your own performance or choose synthetic narration. Listen with the film and shape the delivery around its tone and pace.',image:'feature-voice',style:'portrait',alt:'Recording panel with Real Voice and Synthetic Speech choices and voice direction controls.'},
{title:'Automatic ducking. A mix you control.',text:'Lower the film audio beneath narration automatically. Fine-tune levels and transitions to preserve the impact of dialogue, music and important sounds.',image:'feature-ducking',style:'ducking',alt:'Actual Narracue demonstration showing an editable ducking envelope and automatic and manual presets.'},
{title:'Catch the details before delivery.',text:'Find unapproved text, missing audio and timing issues in one review queue. Return directly to the cues that need your attention.',image:'review',style:'review',alt:'Actual review workspace showing descriptions that still need approval or audio.'},
{title:'From finished script to final delivery.',text:'Export mixed or AD-only timed audio and a timecoded script for delivery. Choose the outputs that suit the next step in production.',image:'feature-export',style:'export',alt:'Export dialog showing WAV and MP3 options, bit depth, channels, mixed track and AD-only timed track.',link:true}
];
export default function FeatureGallery(){
const [api, setApi] = useState<CarouselApi>();
const [current, setCurrent] = useState(0);
useEffect(() => {
  if (!api) return;
  const update = () => setCurrent(api.selectedScrollSnap());
  update();
  api.on('select', update);
  api.on('reInit', update);
  return () => { api.off('select', update); api.off('reInit', update); };
}, [api]);
return <section className="feature-section" id="features" aria-labelledby="features-heading">
<div className="wrap feature-heading"><div><span className="eyebrow">TOOLS FOR THE CRAFT</span><h2 id="features-heading">Less time on the mechanics.<br/><span>More room for the film.</span></h2></div><p>Eight ways to keep production moving,<br/>with the editorial decisions in your hands.</p></div>
<Carousel setApi={setApi} opts={{align:'start',containScroll:'trimSnaps',slidesToScroll:1}} className="feature-carousel feature-carousel-single" aria-label="Narracue features" tabIndex={0}>
<CarouselContent className="feature-track">{features.map((f,i)=><CarouselItem key={f.title} className={'feature-slide '+(i===0?'feature-slide-wide':'')} aria-label={(i+1)+' of '+features.length+': '+f.title}>
<article><div className={'feature-image feature-image-'+f.style}><img src={'/images/'+f.image+'.webp'} alt={f.alt} loading="lazy" draggable={false}/></div><p className="feature-caption"><strong>{f.title}</strong> {f.text}</p>{f.link&&<a className="feature-read-more" href="/export-delivery">Explore export &amp; delivery <span aria-hidden="true">↗</span></a>}</article>
</CarouselItem>)}</CarouselContent>
<div className="wrap feature-gallery-footer"><span>Actual Narracue interfaces · AI-generated demo film</span><div className="feature-arrows"><span className="feature-position" aria-live="polite" aria-atomic="true">{current + 1} / {features.length}</span><CarouselPrevious aria-label="Previous feature"/><CarouselNext aria-label="Next feature"/></div></div>
</Carousel>
</section>;
}

