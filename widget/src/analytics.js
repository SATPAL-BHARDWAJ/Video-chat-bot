const SESSION_KEY = 'rvb_session';

function getSessionId() {
  let sid = sessionStorage.getItem(SESSION_KEY);
  if (!sid) {
    sid = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, sid);
  }
  return sid;
}

export function fireEvent(apiUrl, projectId, type, extras = {}) {
  fetch(`${apiUrl}/api/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      project_id: Number(projectId),
      type,
      session_id: getSessionId(),
      ...extras,
    }),
  }).catch(() => {});
}
