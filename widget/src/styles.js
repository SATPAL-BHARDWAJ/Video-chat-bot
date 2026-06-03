export function buildStyles(accentColor) {
  return `
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :host{display:block;width:100%}

    /* ── Player layout ──────────────────────────────── */
    .rvb-player-container{display:flex;flex-direction:column;width:100%;background:#000}
    .rvb-wrapper{position:relative;width:100%;line-height:0}
    video{width:100%;display:block;max-height:80vh}
    .rvb-loading{width:100%;aspect-ratio:16/9;background:#111}

    /* Continue Playing — top-right overlay on the paused video */
    .rvb-continue-btn{
      position:absolute;top:12px;right:12px;
      background:rgba(0,0,0,0.55);color:#fff;
      border:1px solid rgba(255,255,255,0.4);border-radius:20px;
      padding:7px 14px;font-size:13px;
      font-family:system-ui,sans-serif;
      cursor:pointer;backdrop-filter:blur(4px);
      transition:background .15s,border-color .15s;
      line-height:1
    }
    .rvb-continue-btn:hover{background:rgba(0,0,0,0.75);border-color:rgba(255,255,255,0.7)}
    .rvb-continue-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}

    /* Questions reopen — bottom-right overlay */
    .rvb-reopen-btn{
      position:absolute;bottom:14px;right:14px;
      background:${accentColor};color:#fff;
      border:none;border-radius:6px;
      padding:7px 13px;font-size:13px;
      font-family:system-ui,sans-serif;
      cursor:pointer;opacity:.92;
      transition:opacity .15s
    }
    .rvb-reopen-btn:hover{opacity:1}

    /* ── FAQ panel — below the video ───────────────── */
    .rvb-faq-panel{
      background:#fff;
      border-top:3px solid ${accentColor};
      padding:14px 16px 16px;
      display:flex;flex-direction:column;gap:8px;
      max-height:220px;overflow-y:auto
    }
    .rvb-faq-panel-title{
      color:#444;font-family:system-ui,sans-serif;
      font-size:12px;font-weight:600;
      text-transform:uppercase;letter-spacing:.05em;
      margin-bottom:2px;flex-shrink:0
    }
    .rvb-faq-btn{
      background:${accentColor};color:#fff;
      border:none;border-radius:8px;
      padding:11px 14px;font-size:14px;
      font-family:system-ui,sans-serif;
      cursor:pointer;text-align:left;line-height:1.4;
      transition:opacity .15s;flex-shrink:0
    }
    .rvb-faq-btn:hover{opacity:.88}
    .rvb-faq-btn:focus-visible{outline:3px solid ${accentColor};outline-offset:2px}

    /* ── Chatbot mode ───────────────────────────────── */
    .rvb-chatbot-root{
      position:fixed;bottom:24px;right:24px;
      z-index:2147483647;
      display:flex;flex-direction:column;align-items:flex-end;gap:12px
    }
    .rvb-launcher{
      width:60px;height:60px;
      border-radius:50%;border:none;
      background:${accentColor};
      display:flex;align-items:center;justify-content:center;
      cursor:pointer;
      box-shadow:0 4px 16px rgba(0,0,0,0.28);
      transition:transform .15s,box-shadow .15s;
      flex-shrink:0
    }
    .rvb-launcher:hover{transform:scale(1.06);box-shadow:0 6px 20px rgba(0,0,0,0.34)}
    .rvb-launcher:focus-visible{outline:3px solid #fff;outline-offset:3px}
    .rvb-popup{
      width:360px;max-width:calc(100vw - 32px);
      background:#000;
      border-radius:16px;
      box-shadow:0 8px 32px rgba(0,0,0,0.22);
      overflow:hidden;
      display:flex;flex-direction:column
    }
    .rvb-popup-header{
      display:flex;align-items:center;justify-content:space-between;
      padding:12px 14px 12px 16px;
      background:${accentColor};
      flex-shrink:0
    }
    .rvb-popup-title{
      color:#fff;font-family:system-ui,sans-serif;
      font-size:14px;font-weight:600;
      white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
      margin-right:8px
    }
    .rvb-popup-close{
      background:transparent;border:none;
      color:rgba(255,255,255,0.85);cursor:pointer;
      display:flex;align-items:center;justify-content:center;
      padding:2px;border-radius:4px;flex-shrink:0;
      transition:color .15s
    }
    .rvb-popup-close:hover{color:#fff}
    .rvb-popup-close:focus-visible{outline:2px solid #fff;outline-offset:2px}
    .rvb-popup-body{overflow:hidden}
  `;
}
