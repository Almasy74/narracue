'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import './hero-player.css';

const description = 'A woman stands on a pier that leads to a lighthouse, her gaze fixed on the choppy seas and cloudy horizon. The wind ruffles her long, auburn, wavy hair and orange trench coat. A ferry passes by.';
const clock = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${Math.floor(seconds % 60).toString().padStart(2, '0')}`;

export default function HeroPlayer({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const dragging = useRef(false);
  const selectedTime = useRef(0);
  const seekRequest = useRef(0);
  const localMedia = useRef<Promise<void> | null>(null);
  const objectUrl = useRef<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const ended = duration > 0 && time >= duration;

  useEffect(() => () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
  }, []);

  // A local Blob can seek independently of byte-range support on the host.
  function prepareMedia() {
    if (!localMedia.current) {
      localMedia.current = (async () => {
        const response = await fetch(src);
        if (!response.ok) throw new Error('Film download failed');
        const blob = await response.blob();
        const media = video.current;
        if (!media) return;
        const url = URL.createObjectURL(blob);
        objectUrl.current = url;
        await new Promise<void>((resolve, reject) => {
          const cleanup = () => {
            media.removeEventListener('loadedmetadata', ready);
            media.removeEventListener('error', failed);
          };
          const ready = () => { cleanup(); resolve(); };
          const failed = () => { cleanup(); reject(new Error('Film could not load')); };
          media.addEventListener('loadedmetadata', ready);
          media.addEventListener('error', failed);
          media.src = url;
          media.load();
        });
      })().catch(error => { localMedia.current = null; throw error; });
    }
    return localMedia.current;
  }

  async function togglePlayback() {
    const media = video.current;
    if (!media) return;
    if (!media.paused) { media.pause(); return; }
    await seekAndPlay(media.ended ? 0 : time);
  }

  async function seekAndPlay(seconds: number) {
    const media = video.current;
    if (!media || !duration) return;
    const next = Math.max(0, Math.min(seconds, duration - 0.05));
    const request = ++seekRequest.current;
    selectedTime.current = next;
    setTime(next);
    setError('');
    try {
      await prepareMedia();
      if (request !== seekRequest.current || dragging.current) return;
      media.currentTime = next;
      await media.play();
    }
    catch { setError('Press play to continue from the selected position.'); }
  }

  return <figure className="hero-scene scene-player interactive-scene">
    <div className="scene-titlebar"><span className="scene-project"><img src="/favicon.svg" width="16" height="16" alt=""/>The Lighthouse</span><span>SCENE 01</span></div>
    <div className="scene-film">
      <video ref={video} src={src} poster="/images/harbour.webp" playsInline preload="metadata" aria-label="The Lighthouse, with audio description" aria-describedby="harbour-description" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onTimeUpdate={event => { if (!dragging.current) setTime(event.currentTarget.currentTime); }} onLoadedMetadata={event => { const value = event.currentTarget.duration; setDuration(Number.isFinite(value) ? value : 0); }} onVolumeChange={event => setMuted(event.currentTarget.muted)} onError={() => setError('The film could not load. Please reload the page.')} />
    </div>
    <div className="scene-timebar">
      <button type="button" className="scene-control" aria-label={playing ? 'Pause film' : 'Play film'} onClick={togglePlayback}>{playing ? <Pause size={17}/> : <Play size={17}/>}</button>
      <span className="scene-live-time">{clock(time)}</span>
      <input className="scene-seek" type="range" min="0" max={duration || 1} step="0.05" value={time} disabled={!duration} aria-label="Seek and play from this position" aria-valuetext={`${clock(time)} of ${clock(duration)}`} onPointerDown={event => { dragging.current = true; selectedTime.current = time; ++seekRequest.current; video.current?.pause(); event.currentTarget.setPointerCapture(event.pointerId); }} onChange={event => { const next = Number(event.currentTarget.value); selectedTime.current = next; setTime(next); if (!dragging.current) void seekAndPlay(next); }} onPointerUp={() => { dragging.current = false; void seekAndPlay(selectedTime.current); }} onPointerCancel={() => { dragging.current = false; if (video.current) setTime(video.current.currentTime); }}/>
      <span>{duration ? clock(duration) : '—:—'}</span>
      <button type="button" className="scene-control" aria-label={muted ? 'Unmute film' : 'Mute film'} aria-pressed={muted} onClick={() => { if (video.current) video.current.muted = !video.current.muted; }}>{muted ? <VolumeX size={18}/> : <Volume2 size={18}/>}</button>
    </div>
    {error && <p className="scene-playback-error" role="alert">{error}</p>}
    <figcaption><div className="scene-cue-heading"><span className="scene-caption-label"><span className="scene-ad-badge">AD</span>DESCRIPTION 01</span><span className="scene-cue-time">{playing ? 'PLAYING' : ended ? 'COMPLETE' : 'READY TO PLAY'}</span></div><p id="harbour-description">{description}</p><span className="scene-image-credit">Illustrated workspace</span></figcaption>
  </figure>;
}
