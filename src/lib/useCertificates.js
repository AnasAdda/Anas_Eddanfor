import { useEffect, useState } from 'react';
import { supabase } from './supabase.js';
import fallback from '../certificates.json';

const byOrder = (a, b) => a.sort_order - b.sort_order;

// Renders the bundled list immediately, then swaps in the live rows from Supabase,
// adding any bundled rows the database doesn't have yet.
export default function useCertificates() {
  const [rows, setRows] = useState(() => [...fallback].sort(byOrder));

  useEffect(() => {
    let cancelled = false;
    supabase
      .from('certificates')
      .select('slug, title, issuer, category, issued_on, date_precision, credential_id, verify_url, file_path, details, parent_slug, sort_order')
      .order('sort_order')
      .then(({ data, error }) => {
        if (cancelled || error || !data?.length) return;
        // Keep bundled certificates that the database doesn't have yet.
        const live = new Set(data.map(r => r.slug));
        setRows([...data, ...fallback.filter(r => !live.has(r.slug))].sort(byOrder));
      });
    return () => { cancelled = true; };
  }, []);

  return rows;
}

export const topLevelCount = fallback.filter(c => !c.parent_slug).length;
