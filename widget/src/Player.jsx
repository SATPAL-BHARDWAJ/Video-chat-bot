import { useState, useEffect, useRef } from 'preact/hooks';
import FaqPanel from './FaqOverlay';
import { fireEvent } from './analytics';

export default function Player({ config, apiUrl, projectId }) {
  const videoRef = useRef(null);
  const triggeredRef = useRef(new Set());
  const answerCtxRef = useRef(null);   // { faqId, answerEnd, pausePointId }
  const lastPpRef = useRef(null);
  const viewFiredRef = useRef(false);

  const [activePp, setActivePp] = useState(null);  // controls "Continue Playing" overlay
  const [visiblePp, setVisiblePp] = useState(null); // controls FAQ panel (stays visible)

  const pausePoints = config.pause_points ?? [];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => {
      const t = video.currentTime;
      const ctx = answerCtxRef.current;

      if (ctx && t >= ctx.answerEnd) {
        fireEvent(apiUrl, projectId, 'answer_complete', { faq_id: ctx.faqId });
        answerCtxRef.current = null;

        if (config.post_answer_behavior === 'return_to_pause') {
          video.pause();
          const pp = pausePoints.find((p) => p.id === ctx.pausePointId)
                  ?? lastPpRef.current
                  ?? null;
          if (pp) {
            setActivePp(pp);
          }
        }
        return;
      }

      if (!ctx && !activePp) {
        for (const pp of pausePoints) {
          if (!triggeredRef.current.has(pp.id) && t >= pp.timestamp_seconds) {
            triggeredRef.current.add(pp.id);
            lastPpRef.current = pp;
            video.pause();
            setActivePp(pp);
            setVisiblePp(pp);
            fireEvent(apiUrl, projectId, 'pause_reached');
            break;
          }
        }
      }
    };

    const onCanPlay = () => {
      if (!viewFiredRef.current) {
        viewFiredRef.current = true;
        fireEvent(apiUrl, projectId, 'view');
      }
    };

    const onEnded = () => {
      const ctx = answerCtxRef.current;
      if (ctx) {
        fireEvent(apiUrl, projectId, 'answer_complete', { faq_id: ctx.faqId });
        answerCtxRef.current = null;
      }
      fireEvent(apiUrl, projectId, 'video_complete');
      triggeredRef.current.clear();
      lastPpRef.current = null;
      setActivePp(null);
      setVisiblePp(null);
    };

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('ended', onEnded);

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('ended', onEnded);
    };
  }, [activePp]);

  function onFaqTap(faq) {
    const video = videoRef.current;
    if (!video) return;

    fireEvent(apiUrl, projectId, 'faq_tap', { faq_id: faq.id });

    let answerEnd = faq.answer_end_timestamp_seconds ?? null;
    if (!answerEnd) {
      const sorted = [...pausePoints].sort((a, b) => a.timestamp_seconds - b.timestamp_seconds);
      const nextPp = sorted.find((p) => p.timestamp_seconds > faq.answer_timestamp_seconds);
      answerEnd = nextPp ? nextPp.timestamp_seconds : Infinity;
    }

    answerCtxRef.current = {
      faqId: faq.id,
      answerEnd,
      pausePointId: activePp?.id ?? null,
    };

    video.currentTime = faq.answer_timestamp_seconds;
    setActivePp(null);
    video.play().catch(() => {});
  }

  function onContinue() {
    const video = videoRef.current;
    if (!video) return;
    setActivePp(null);
    video.play().catch(() => {});
  }

  return (
    <div class="rvb-player-container">
      <div class="rvb-wrapper">
        <video
          ref={videoRef}
          src={config.video_url}
          controls
          playsinline
        />
        {activePp && (
          <button class="rvb-continue-btn" onClick={onContinue}>
            ▶ Continue Playing
          </button>
        )}
      </div>
      {visiblePp && <FaqPanel pp={visiblePp} onTap={onFaqTap} />}
    </div>
  );
}
