'use client';
import { useState, useRef, useEffect } from 'react';
import styles from './GridGenerator.module.css';

type GridType = 'grid' | 'columns' | 'rows' | 'dots' | 'squares' | 'diagonal' | 'cross';

interface S {
  type: GridType;
  cols: number;
  rows: number;
  lw: number;
  op: number;
  ds: number;
  fg: string;
  bg: string;
  w: number;
  h: number;
}

const isHex = (v: string) => /^#[0-9a-fA-F]{6}$/.test(v);

function buildContent(W: number, H: number, s: S): string {
  const { type, cols, rows, lw, op, ds, fg, bg } = s;
  const o = (op / 100).toFixed(3);
  const p: string[] = [`<rect width="${W}" height="${H}" fill="${bg}"/>`];

  if (type === 'grid') {
    const cw = W / cols, rh = H / rows;
    for (let i = 0; i <= cols; i++) {
      const x = (i * cw).toFixed(2);
      p.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${fg}" stroke-width="${lw}" opacity="${o}"/>`);
    }
    for (let j = 0; j <= rows; j++) {
      const y = (j * rh).toFixed(2);
      p.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${fg}" stroke-width="${lw}" opacity="${o}"/>`);
    }
  } else if (type === 'columns') {
    const cw = W / cols;
    for (let i = 0; i <= cols; i++) {
      const x = (i * cw).toFixed(2);
      p.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${fg}" stroke-width="${lw}" opacity="${o}"/>`);
    }
  } else if (type === 'rows') {
    const rh = H / rows;
    for (let j = 0; j <= rows; j++) {
      const y = (j * rh).toFixed(2);
      p.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${fg}" stroke-width="${lw}" opacity="${o}"/>`);
    }
  } else if (type === 'dots') {
    const cw = W / cols, rh = H / rows;
    const r = (ds / 2).toFixed(2);
    for (let i = 0; i <= cols; i++)
      for (let j = 0; j <= rows; j++)
        p.push(`<circle cx="${(i * cw).toFixed(2)}" cy="${(j * rh).toFixed(2)}" r="${r}" fill="${fg}" opacity="${o}"/>`);
  } else if (type === 'squares') {
    const cw = W / cols, rh = H / rows;
    for (let i = 0; i <= cols; i++)
      for (let j = 0; j <= rows; j++)
        p.push(`<rect x="${(i * cw - ds / 2).toFixed(2)}" y="${(j * rh - ds / 2).toFixed(2)}" width="${ds}" height="${ds}" fill="${fg}" opacity="${o}"/>`);
  } else if (type === 'diagonal') {
    const sp = W / cols;
    for (let d = -H; d <= W + H; d += sp)
      p.push(`<line x1="${d.toFixed(2)}" y1="0" x2="${(d + H).toFixed(2)}" y2="${H}" stroke="${fg}" stroke-width="${lw}" opacity="${o}"/>`);
  } else if (type === 'cross') {
    const cw = W / cols, rh = H / rows;
    for (let i = 0; i <= cols; i++) {
      const x = (i * cw).toFixed(2);
      p.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${fg}" stroke-width="${lw}" opacity="${o}"/>`);
    }
    for (let j = 0; j <= rows; j++) {
      const y = (j * rh).toFixed(2);
      p.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${fg}" stroke-width="${lw}" opacity="${o}"/>`);
    }
    for (let d = -H; d <= W + H; d += cw) {
      p.push(`<line x1="${d.toFixed(2)}" y1="0" x2="${(d + H).toFixed(2)}" y2="${H}" stroke="${fg}" stroke-width="${lw}" opacity="${o}"/>`);
      p.push(`<line x1="${(d + H).toFixed(2)}" y1="0" x2="${d.toFixed(2)}" y2="${H}" stroke="${fg}" stroke-width="${lw}" opacity="${o}"/>`);
    }
  }

  return p.join('');
}

const TYPE_BUTTONS: { type: GridType; label: string; icon: React.ReactNode }[] = [
  {
    type: 'grid', label: 'Grid',
    icon: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
  },
  {
    type: 'columns', label: 'Columns',
    icon: <><rect x="3" y="3" width="5" height="18"/><rect x="10" y="3" width="5" height="18"/><rect x="17" y="3" width="4" height="18"/></>,
  },
  {
    type: 'rows', label: 'Rows',
    icon: <><rect x="3" y="3" width="18" height="5"/><rect x="3" y="10" width="18" height="5"/><rect x="3" y="17" width="18" height="4"/></>,
  },
  {
    type: 'dots', label: 'Dots',
    icon: <><circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  },
  {
    type: 'squares', label: 'Squares',
    icon: <><rect x="4" y="4" width="4" height="4"/><rect x="10" y="4" width="4" height="4"/><rect x="16" y="4" width="4" height="4"/><rect x="4" y="10" width="4" height="4"/><rect x="10" y="10" width="4" height="4"/><rect x="16" y="10" width="4" height="4"/><rect x="4" y="16" width="4" height="4"/><rect x="10" y="16" width="4" height="4"/><rect x="16" y="16" width="4" height="4"/></>,
  },
  {
    type: 'diagonal', label: 'Diagonal',
    icon: <><line x1="3" y1="21" x2="21" y2="3"/><line x1="9" y1="21" x2="21" y2="9"/><line x1="15" y1="21" x2="21" y2="15"/><line x1="3" y1="15" x2="15" y2="3"/></>,
  },
];

export default function GridGenerator() {
  const [s, setS] = useState<S>({
    type: 'grid', cols: 20, rows: 20, lw: 1, op: 80,
    ds: 4, fg: '#000000', bg: '#ffffff', w: 800, h: 800,
  });
  const [hexFg, setHexFg] = useState('#000000');
  const [hexBg, setHexBg] = useState('#ffffff');
  const [copied, setCopied] = useState(false);
  const [showDl, setShowDl] = useState(false);
  const dlRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showDl) return;
    function handleOutside(e: MouseEvent) {
      if (dlRef.current && !dlRef.current.contains(e.target as Node)) {
        setShowDl(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [showDl]);

  const svgInner = buildContent(s.w, s.h, s);

  function setType(t: GridType) {
    setS(prev => ({ ...prev, type: t }));
  }

  function upd(k: keyof S, v: string) {
    const n = parseFloat(v);
    setS(prev => ({ ...prev, [k]: (k === 'w' || k === 'h') ? (n || 800) : n }));
  }

  function onPick(k: 'fg' | 'bg', v: string) {
    setS(prev => ({ ...prev, [k]: v }));
    if (k === 'fg') setHexFg(v);
    else setHexBg(v);
  }

  function onHex(k: 'fg' | 'bg', rawV: string) {
    const v = rawV.startsWith('#') ? rawV : '#' + rawV;
    if (k === 'fg') setHexFg(v);
    else setHexBg(v);
    if (isHex(v)) setS(prev => ({ ...prev, [k]: v }));
  }

  function onBlur(k: 'fg' | 'bg', v: string) {
    if (!isHex(v)) {
      if (k === 'fg') setHexFg(s.fg);
      else setHexBg(s.bg);
    }
  }

  function getSVGString() {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${s.w}" height="${s.h}" viewBox="0 0 ${s.w} ${s.h}">${svgInner}</svg>`;
  }

  function copySVG() {
    const text = getSVGString();
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }).catch(() => {});
  }

  function downloadSVG() {
    const blob = new Blob([getSVGString()], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'grid-pattern.svg';
    a.click();
    URL.revokeObjectURL(url);
    setShowDl(false);
  }

  function downloadRaster(format: 'png' | 'jpg') {
    const svgBlob = new Blob([getSVGString()], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = s.w;
      canvas.height = s.h;
      const ctx = canvas.getContext('2d')!;
      if (format === 'jpg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, s.w, s.h);
      }
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(svgUrl);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `grid-pattern.${format}`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        },
        format === 'jpg' ? 'image/jpeg' : 'image/png',
        format === 'jpg' ? 0.95 : undefined,
      );
    };
    img.src = svgUrl;
    setShowDl(false);
  }

  const showShape = s.type === 'dots' || s.type === 'squares';

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>

        {/* ── Panel ── */}
        <div className={styles.panel}>

          <div className={styles.panelTitle}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
            </svg>
            Grid Generator
          </div>

          {/* Grid type */}
          <div>
            <div className={styles.secLabel}>Grid type</div>
            <div className={styles.typeGrid}>
              {TYPE_BUTTONS.map(({ type, label, icon }) => (
                <button
                  key={type}
                  className={`${styles.tb}${s.type === type ? ' ' + styles.active : ''}`}
                  onClick={() => setType(type)}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {icon}
                  </svg>
                  {label}
                </button>
              ))}
              <button
                className={`${styles.tb} ${styles.span3}${s.type === 'cross' ? ' ' + styles.active : ''}`}
                onClick={() => setType('cross')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="3" x2="21" y2="21"/>
                  <line x1="21" y1="3" x2="3" y2="21"/>
                  <line x1="12" y1="3" x2="12" y2="21"/>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                </svg>
                Cross / Hatching
              </button>
            </div>
          </div>

          <hr className={styles.divl}/>

          {/* Sliders */}
          <div className={styles.cr}>
            <div className={styles.ch}>
              <span className={styles.cl}>Column count</span>
              <span className={styles.cv}>{Math.round(s.cols)}</span>
            </div>
            <input type="range" min="2" max="100" value={s.cols} step="1"
              onChange={e => upd('cols', e.target.value)}/>
          </div>

          <div className={styles.cr}>
            <div className={styles.ch}>
              <span className={styles.cl}>Row count</span>
              <span className={styles.cv}>{Math.round(s.rows)}</span>
            </div>
            <input type="range" min="2" max="100" value={s.rows} step="1"
              onChange={e => upd('rows', e.target.value)}/>
          </div>

          <div className={styles.cr}>
            <div className={styles.ch}>
              <span className={styles.cl}>Line weight</span>
              <span className={styles.cv}>{s.lw.toFixed(1)}px</span>
            </div>
            <input type="range" min="0.2" max="10" value={s.lw} step="0.1"
              onChange={e => upd('lw', e.target.value)}/>
          </div>

          <div className={styles.cr}>
            <div className={styles.ch}>
              <span className={styles.cl}>Opacity</span>
              <span className={styles.cv}>{Math.round(s.op)}%</span>
            </div>
            <input type="range" min="1" max="100" value={s.op} step="1"
              onChange={e => upd('op', e.target.value)}/>
          </div>

          {showShape && (
            <div className={styles.cr}>
              <div className={styles.ch}>
                <span className={styles.cl}>{s.type === 'squares' ? 'Square size' : 'Dot size'}</span>
                <span className={styles.cv}>{s.ds.toFixed(1)}px</span>
              </div>
              <input type="range" min="0.5" max="80" value={s.ds} step="0.5"
                onChange={e => upd('ds', e.target.value)}/>
            </div>
          )}

          <hr className={styles.divl}/>

          {/* Colors */}
          <div>
            <div className={styles.secLabel} style={{ marginBottom: '8px' }}>Colors</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

              <div>
                <div style={{ fontSize: '11px', color: '#999', marginBottom: '4px' }}>Pattern</div>
                <div className={styles.colorRow}>
                  <div className={styles.sw} style={{ background: s.fg }}>
                    <input type="color" value={s.fg} onChange={e => onPick('fg', e.target.value)}/>
                  </div>
                  <input className={styles.hi} type="text" value={hexFg} maxLength={7}
                    onChange={e => onHex('fg', e.target.value)}
                    onBlur={e => onBlur('fg', e.target.value)}/>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11px', color: '#999', marginBottom: '4px' }}>Background</div>
                <div className={styles.colorRow}>
                  <div className={styles.sw} style={{ background: s.bg, borderColor: '#ddd' }}>
                    <input type="color" value={s.bg} onChange={e => onPick('bg', e.target.value)}/>
                  </div>
                  <input className={styles.hi} type="text" value={hexBg} maxLength={7}
                    onChange={e => onHex('bg', e.target.value)}
                    onBlur={e => onBlur('bg', e.target.value)}/>
                </div>
              </div>

            </div>
          </div>

          <hr className={styles.divl}/>

          {/* Canvas size */}
          <div>
            <div className={styles.secLabel} style={{ marginBottom: '6px' }}>Canvas size (px)</div>
            <div className={styles.sz}>
              <input className={styles.si} type="number" value={s.w} placeholder="W"
                onChange={e => upd('w', e.target.value)}/>
              <span style={{ fontSize: '13px', color: '#bbb', alignSelf: 'center' }}>×</span>
              <input className={styles.si} type="number" value={s.h} placeholder="H"
                onChange={e => upd('h', e.target.value)}/>
            </div>
          </div>

          {/* Copy button */}
          <button
            className={`${styles.cpbtn}${copied ? ' ' + styles.ok : ''}`}
            onClick={copySVG}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="9" y="9" width="13" height="13" rx="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            {copied ? '✓ Copied! Now paste in Figma' : 'Copy SVG'}
          </button>

          {/* Download button */}
          <div className={styles.dlwrap} ref={dlRef}>
            {showDl && (
              <div className={styles.dlmenu}>
                <button className={styles.dlitem} onClick={downloadSVG}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"/><line x1="12" y1="3" x2="12" y2="15"/>
                    <path d="M5 20h14"/>
                  </svg>
                  Vector file
                  <span className={styles.dlbadge}>SVG</span>
                </button>
                <button className={styles.dlitem} onClick={() => downloadRaster('png')}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"/><line x1="12" y1="3" x2="12" y2="15"/>
                    <path d="M5 20h14"/>
                  </svg>
                  Transparent image
                  <span className={styles.dlbadge}>PNG</span>
                </button>
                <button className={styles.dlitem} onClick={() => downloadRaster('jpg')}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"/><line x1="12" y1="3" x2="12" y2="15"/>
                    <path d="M5 20h14"/>
                  </svg>
                  Compressed image
                  <span className={styles.dlbadge}>JPG</span>
                </button>
              </div>
            )}
            <button className={styles.dlbtn} onClick={() => setShowDl(v => !v)}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download
              <span className={styles.dlChevron}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </span>
            </button>
          </div>

        </div>

        {/* ── Preview ── */}
        <div className={styles.parea}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${s.w} ${s.h}`}
            preserveAspectRatio="xMidYMid meet"
            style={{ width: '100%', height: '100%', display: 'block' }}
            dangerouslySetInnerHTML={{ __html: svgInner }}
          />
        </div>

      </div>
    </div>
  );
}
