'use client';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const views = [
{ key:'workspace', label:'Write & time', image:'workspace', title:'Picture, script and timing. In the same view.', description:'Select a gap in the timeline, write your description and keep the scene in view. Every block carries its own timing and approval state.' },
{ key:'review', label:'Review & refine', image:'review', title:'Know what still needs your attention.', description:'Work through descriptions that need approval or audio. Review flags timing and coverage issues so you can return to the right moment and make the call.' }
];
export default function ProductTour(){
return <Tabs defaultValue="workspace" className="product-tour">
<TabsList className="tour-tabs" aria-label="Explore the Narracue workspace">{views.map(v=><TabsTrigger key={v.key} value={v.key}>{v.label}</TabsTrigger>)}</TabsList>
{views.map(v=><TabsContent key={v.key} value={v.key}>
<figure className="product-figure">
<Dialog><DialogTrigger className="screenshot-button" aria-label={'Enlarge Narracue '+v.label+' screenshot'}><img src={'/images/'+v.image+'.webp'} alt={'Actual Narracue '+v.label+' interface, with an original generated harbour scene and a demonstration description project.'} width="1600" height="1000" loading="lazy"/><span className="enlarge-label">Explore the detail <span aria-hidden="true">↗</span></span></DialogTrigger>
<DialogContent className="image-dialog"><DialogTitle>Narracue · {v.label}</DialogTitle><DialogDescription>Actual application interface with a demonstration project. The film scene is AI-generated.</DialogDescription><div className="zoom-image"><img src={'/images/'+v.image+'.webp'} alt={'Full-size Narracue '+v.label+' workspace'} width="1600" height="1000"/></div></DialogContent></Dialog>
<figcaption><span>NARRACUE — {v.label.toUpperCase()}</span><span>Actual interface · demonstration project</span></figcaption></figure>
<div className="tour-description"><h3>{v.title}</h3><p>{v.description}</p></div>
</TabsContent>)}
</Tabs>
}