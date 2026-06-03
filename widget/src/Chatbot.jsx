import { useState, useRef } from 'preact/hooks';
import Player from './Player';

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 5.14v14l11-7-11-7z" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none" />
  </svg>
);

export default function Chatbot({ config, apiUrl, projectId }) {
  const [open, setOpen] = useState(false);
  const playerKeyRef = useRef(0);

  function openPopup() {
    // Increment key to ensure a fresh Player mounts each time popup opens
    playerKeyRef.current += 1;
    setOpen(true);
  }

  function closePopup() {
    setOpen(false);
  }

  return (
    <div class="rvb-chatbot-root">
      {open && (
        <div class="rvb-popup">
          <div class="rvb-popup-header">
            <span class="rvb-popup-title">{config.title}</span>
            <button class="rvb-popup-close" onClick={closePopup} aria-label="Close">
              <CloseIcon />
            </button>
          </div>
          <div class="rvb-popup-body">
            <Player
              key={playerKeyRef.current}
              config={config}
              apiUrl={apiUrl}
              projectId={projectId}
            />
          </div>
        </div>
      )}

      <button
        class="rvb-launcher"
        onClick={open ? closePopup : openPopup}
        aria-label={open ? 'Close video' : 'Open video'}
      >
        {open ? <CloseIcon /> : <PlayIcon />}
      </button>
    </div>
  );
}
