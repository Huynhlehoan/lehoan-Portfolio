import { useState } from 'react';
import { useLang } from '../context/LangContext.jsx';

// Original illustration for Bến Lạ. Visitors lift the fog tile by tile.
const R = 50;
const H = R * Math.sqrt(3);
const LAND = {
  forest: '#3f8f5f', field: '#e3b94f', hill: '#c9714a', stone: '#8d97ab', gold: '#f3cf4a', volcano: '#5b3a48',
};
// [column, row, terrain, starts under fog]
const TILES = [
  [1, 0, 'forest'], [2, 0, 'field'], [3, 0, 'stone', true], [4, 0, 'gold', true],
  [0, 1, 'hill'], [1, 1, 'field'], [2, 1, 'forest'], [3, 1, 'volcano', true], [4, 1, 'forest', true],
  [1, 2, 'stone'], [2, 2, 'hill'], [3, 2, 'field', true], [4, 2, 'hill', true],
  [2, 3, 'forest', true], [3, 3, 'gold', true],
];

const center = (c, r) => [50 + c * R * 1.5 + 25, 60 + r * H + (c % 2 ? H / 2 : 0)];
const hex = (x, y, s) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(x + s * Math.cos(a)).toFixed(1)},${(y + s * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

function Mark({ terrain }) {
  switch (terrain) {
    case 'forest':
      return <path d="M-14 12L-4-12 6 12zM4 14l8-18 8 18z" fill="#25633f" />;
    case 'field':
      return <path d="M-18-8q9-6 18 0t18 0M-18 3q9-6 18 0t18 0M-18 14q9-6 18 0t18 0" fill="none" stroke="#a87c1f" strokeWidth="3.5" strokeLinecap="round" />;
    case 'hill':
      return <path d="M-22 12a12 12 0 0 1 24 0zM-4 12a13 13 0 0 1 26 0z" fill="#93472a" />;
    case 'stone':
      return <path d="M-20 13L-8-9 1 3 8-6 21 13z" fill="#5c667c" />;
    case 'gold':
      return <path d="M0-16L13-2 0 15-13-2z" fill="#a87608" />;
    default:
      return (
        <>
          <path d="M-23 16L-7-10H7L23 16z" fill="#33202a" />
          <path d="M-7-10H7L3 4-1-2-4 8z" fill="#ff7b45" />
        </>
      );
  }
}

export default function IslandMap() {
  const { t } = useLang();
  const [lifted, setLifted] = useState({});
  const lift = (key) => setLifted((l) => ({ ...l, [key]: true }));

  return (
    <div className="aspect-[16/10] rounded bg-[#173f66] p-3 flex flex-col">
      <svg viewBox="10 0 430 435" className="w-full flex-1 min-h-0" role="group" aria-label="Bến Lạ">
        {TILES.map(([c, r]) => (
          <polygon key={`s${c}${r}`} points={hex(...center(c, r), R + 11)} fill="#2c6b9c" />
        ))}
        {TILES.map(([c, r, terrain, fog]) => {
          const key = `${c}-${r}`;
          const [x, y] = center(c, r);
          const open = lifted[key];
          return (
            <g key={key}>
              <polygon points={hex(x, y, R - 2)} fill={LAND[terrain]} />
              <g transform={`translate(${x} ${y})`}><Mark terrain={terrain} /></g>
              {fog && (
                <g
                  className={`fog ${open ? 'lifted' : ''}`}
                  role="button"
                  tabIndex={open ? -1 : 0}
                  aria-hidden={open ? true : undefined}
                  aria-label={t('projects.mapTile')}
                  onClick={() => lift(key)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      lift(key);
                    }
                  }}
                >
                  <polygon points={hex(x, y, R - 1)} fill="#cfdbe8" />
                  <path
                    d={`M${x - 24} ${y - 6}q8-9 16 0t16 0 16 0M${x - 24} ${y + 9}q8-9 16 0t16 0 16 0`}
                    fill="none" stroke="#9fb3c8" strokeWidth="4" strokeLinecap="round"
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-center text-[13px] text-white/90">{t('projects.mapHint')}</p>
    </div>
  );
}
