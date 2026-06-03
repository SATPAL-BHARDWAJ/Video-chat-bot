import { render } from 'preact';
import App from './App';

const scripts = document.querySelectorAll('script[data-project-id]');
const script = scripts[scripts.length - 1];

if (!script) {
  console.warn('[RewireVideoBot] No <script data-project-id="..."> found.');
} else {
  const projectId = script.dataset.projectId;
  const apiUrl = (script.dataset.apiUrl || '').replace(/\/$/, '');

  const host = document.createElement('div');
  script.insertAdjacentElement('afterend', host);

  const shadow = host.attachShadow({ mode: 'open' });
  const container = document.createElement('div');
  shadow.appendChild(container);

  render(<App projectId={projectId} apiUrl={apiUrl} />, container);
}
