import { useEffect, useState } from 'react';

interface VideoTeaserProps {
  youtubeId: string;
  title: string;
  label?: string;
  blurb?: string;
  compact?: boolean;
}

export default function VideoTeaser({ youtubeId, title, label = 'Watch the teaser', blurb, compact = false }: VideoTeaserProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <button type='button' className={`video-teaser${compact ? ' video-teaser-compact' : ''}`} onClick={() => setOpen(true)} aria-label={`${label}: ${title}`}>
        <span className='video-teaser-thumb'>
          <img src={`https://i.ytimg.com/vi/${youtubeId}/oardefault.jpg`} alt='' loading='lazy' />
          <span className='video-teaser-play' aria-hidden='true' />
        </span>
        <span className='video-teaser-text'>
          <span className='video-teaser-label'>▶ {label}</span>
          {!compact && <span className='video-teaser-title'>{title}</span>}
          {!compact && blurb && <span className='video-teaser-blurb'>{blurb}</span>}
        </span>
      </button>
      {open &&
        <div className='video-lightbox' role='dialog' aria-modal='true' aria-label={title} onClick={() => setOpen(false)}>
          <div className='video-lightbox-frame' onClick={(e) => e.stopPropagation()}>
            <button type='button' className='video-lightbox-close' onClick={() => setOpen(false)} aria-label='Close video'>&times;</button>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={title}
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
              referrerPolicy='strict-origin-when-cross-origin'
              allowFullScreen
            />
          </div>
        </div>
      }
    </>
  );
}
