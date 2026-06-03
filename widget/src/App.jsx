import { useState, useEffect } from 'preact/hooks';
import Player from './Player';
import Chatbot from './Chatbot';
import { buildStyles } from './styles';

export default function App({ projectId, apiUrl }) {
  const [config, setConfig] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`${apiUrl}/api/projects/${projectId}/config`)
      .then((r) => {
        if (!r.ok) throw new Error('config fetch failed');
        return r.json();
      })
      .then((json) => setConfig(json.data))
      .catch(() => setError(true));
  }, []);

  if (error) return null;
  if (!config) return null;

  const isChatbot = config.display_mode === 'chatbot';

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: buildStyles(config.accent_color) }} />
      {isChatbot
        ? <Chatbot config={config} apiUrl={apiUrl} projectId={projectId} />
        : <Player config={config} apiUrl={apiUrl} projectId={projectId} />
      }
    </>
  );
}
