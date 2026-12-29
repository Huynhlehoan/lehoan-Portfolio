import { useState } from 'react';
import { Check, X, Minus, Loader } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';
import { checks, runCheck } from '../lib/checks.js';

const ids = Object.keys(checks);
const icons = { idle: Minus, running: Loader, pass: Check, fail: X };
const colors = { idle: 'text-dim', running: 'text-dim', pass: 'text-pass', fail: 'text-accent' };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default function PageChecks() {
  const { t } = useLang();
  const [results, setResults] = useState({});
  const [phase, setPhase] = useState('idle'); // idle | running | done

  async function run() {
    setPhase('running');
    setResults({});
    for (const id of ids) {
      setResults((r) => ({ ...r, [id]: { state: 'running' } }));
      // Short pause so each row can be followed by eye.
      const [res] = await Promise.all([runCheck(id), wait(180)]);
      setResults((r) => ({ ...r, [id]: { state: res.ok ? 'pass' : 'fail', detail: res.detail } }));
    }
    setPhase('done');
  }

  const passed = ids.filter((id) => results[id]?.state === 'pass').length;
  const button = { idle: 'checks.run', running: 'checks.running', done: 'checks.again' }[phase];

  return (
    <section aria-labelledby="checks-title" className="bg-surface border border-line rounded-md">
      <div className="p-5 sm:p-6">
        <h2 id="checks-title" className="font-display text-xl font-bold">{t('checks.title')}</h2>
        <p className="mt-1 text-[15px] leading-relaxed text-dim">{t('checks.intro')}</p>
      </div>
      <ul className="border-t border-line">
        {ids.map((id) => {
          const { state, detail } = results[id] ?? { state: 'idle' };
          const Icon = icons[state];
          return (
            <li key={id} className="flex items-center gap-3 px-5 sm:px-6 py-2.5 border-b border-line text-[15px]">
              <Icon size={18} strokeWidth={2.5} aria-hidden="true" className={`shrink-0 ${colors[state]}`} />
              <span className="flex-1">{t(`checks.items.${id}`)}</span>
              <span className={`text-sm tabular-nums text-right ${colors[state]}`}>
                <span className={detail ? 'sr-only' : ''}>{t(`checks.state.${state}`)}</span>
                {detail && ` ${detail}`}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
        <button
          onClick={run}
          disabled={phase === 'running'}
          className="rounded-md bg-ink text-bg px-5 py-2.5 font-medium disabled:opacity-60"
        >
          {t(button)}
        </button>
        <p role="status" className={`font-medium ${passed === ids.length ? 'text-pass' : 'text-accent'}`}>
          {phase === 'done' && t('checks.summary').replace('{pass}', passed).replace('{total}', ids.length)}
        </p>
      </div>
    </section>
  );
}
