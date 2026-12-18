import { useMemo, useState } from 'react';
import useCertificates from '../lib/useCertificates.js';
import Icon from './Icon.jsx';
import { storageUrl } from '../lib/supabase.js';

const CATEGORIES = ['All', 'AI & Data', 'Cloud & Infrastructure', 'Networking', 'Programming', 'Project Management', 'Engineering', 'Language'];

const fmtDate = (iso, precision) =>
  precision === 'year'
    ? iso.slice(0, 4)
    : new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });

// Only follow links we expect: files in the certificates bucket and https verify pages.
// ?v= changes when a certificate is updated, so browsers drop a cached old file.
// Newer certificates can ship with the site under assets/certificates/ instead.
const LOCAL = /^assets\/certificates\/[a-z0-9-]+\.(pdf|jpg|png)$/;
const safeFile = (p, v) => {
  if (p && LOCAL.test(p)) return `${p}?v=${v}`;
  return p && /^certificates\/[a-z0-9-]+\.(pdf|jpg|png)$/.test(p) ? storageUrl(`${p}?v=${v}`) : null;
};
const thumbUrl = c => (LOCAL.test(c.file_path || '')
  ? `assets/certificates/thumbs/${c.slug}.jpg?v=${c.issued_on}`
  : storageUrl(`certificates/thumbs/${c.slug}.jpg?v=${c.issued_on}`));
const safeUrl = u => (u && /^https:\/\//.test(u) ? u : null);

export default function Certificates() {
  const rows = useCertificates();
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);

  const { top, children } = useMemo(() => {
    const children = {};
    rows.filter(r => r.parent_slug).forEach(r => { (children[r.parent_slug] ||= []).push(r); });
    return { top: rows.filter(r => !r.parent_slug), children };
  }, [rows]);

  const present = CATEGORIES.filter(c => c === 'All' || top.some(r => r.category === c));
  const shown = filter === 'All' ? top : top.filter(r => r.category === filter);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter certificates">
        {present.map(c => (
          <button key={c} role="tab" aria-selected={filter === c}
            className={filter === c ? 'active' : ''} onClick={() => setFilter(c)}>
            {c}
            <span>{c === 'All' ? top.length : top.filter(r => r.category === c).length}</span>
          </button>
        ))}
      </div>

      <ul className="cert-grid">
        {shown.map(c => {
          const file = safeFile(c.file_path, c.issued_on);
          const verify = safeUrl(c.verify_url);
          const subs = children[c.slug];
          return (
            <li key={c.slug} className="cert-card">
              <a className="thumb" href={file || undefined} target="_blank" rel="noopener noreferrer" tabIndex={file ? 0 : -1}>
                <img src={thumbUrl(c)} alt="" loading="lazy" width="480" height="340" />
                <span className="cat">{c.category}</span>
              </a>
              <div className="cert-body">
                <p className="issuer">{c.issuer}</p>
                <h3>{c.title}</h3>
                <p className="meta">
                  {fmtDate(c.issued_on, c.date_precision)}
                  {c.details && <> · {c.details}</>}
                </p>
                {c.credential_id && <p className="cred">ID {c.credential_id}</p>}
                <div className="cert-links">
                  {file && <a href={file} target="_blank" rel="noopener noreferrer">View certificate</a>}
                  {verify && <a href={verify} target="_blank" rel="noopener noreferrer">Verify <Icon name="external" size={14} /></a>}
                </div>
                {subs && (
                  <div className="subs">
                    <button className="subs-toggle" aria-expanded={open === c.slug}
                      onClick={() => setOpen(open === c.slug ? null : c.slug)}>
                      {open === c.slug ? 'Hide' : 'Show'} {subs.length} courses
                    </button>
                    {open === c.slug && (
                      <ol>
                        {subs.map(s => (
                          <li key={s.slug}>
                            <a href={safeFile(s.file_path, s.issued_on) || undefined} target="_blank" rel="noopener noreferrer">{s.title}</a>
                            <span>{fmtDate(s.issued_on, s.date_precision)}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
