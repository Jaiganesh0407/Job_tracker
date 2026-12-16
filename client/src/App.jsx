import { useEffect, useState, useCallback } from 'react';
import { api, STATUSES } from './api';
import ApplicationForm from './components/ApplicationForm.jsx';

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const ago = (d) => {
  const days = Math.floor((Date.now() - new Date(d)) / 86400000);
  return days <= 0 ? 'Today' : days === 1 ? '1 day ago' : `${days} days ago`;
};

export default function App() {
  const [apps, setApps] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false); // mobile only: show detail as a full-screen sheet
  const [modal, setModal] = useState(null); // null | 'new' | the application being edited
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 2500);
  };

  const load = useCallback(async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (filter) params.status = filter;
      const [list, s] = await Promise.all([api.list(params), api.stats()]);
      setApps(list);
      setStats(s);
      setError('');
    } catch (err) {
      setError(`Could not load applications: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [search, filter]);

  useEffect(() => {
    const t = setTimeout(load, 250); // debounce search typing
    return () => clearTimeout(t);
  }, [load]);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e) => e.key === 'Escape' && setModal(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  const save = async (data) => {
    const isNew = modal === 'new';
    const saved = isNew ? await api.create(data) : await api.update(modal._id, data);
    setSelectedId(saved._id);
    setModal(null);
    flash(isNew ? 'Application added' : 'Changes saved');
    await load();
  };

  const changeStatus = async (a, status) => {
    if (a.status === status) return;
    try {
      await api.update(a._id, { status });
      flash(`Moved to ${status}`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      await api.remove(id);
      setDetailOpen(false);
      flash('Application deleted');
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const pick = (a) => {
    setSelectedId(a._id);
    setDetailOpen(true);
  };

  const total = Object.values(stats).reduce((a, b) => a + b, 0);
  const selected = apps.find((a) => a._id === selectedId) || apps[0] || null;
  const idx = selected ? STATUSES.indexOf(selected.status) : -1;
  const rejected = selected?.status === 'Rejected';

  return (
    <>
      <header className="nav">
        <div className="nav-in">
          <div className="logo"><span className="logo-mark">JT</span>Job Tracker</div>
          <div className="searchbar">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16-4-4" /></svg>
            <input type="search" placeholder="Search by job title or company" aria-label="Search applications" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <button className="primary" onClick={() => setModal('new')}>+ Add application</button>
        </div>
      </header>

      <main>
        <div className="pills" role="group" aria-label="Filter by status">
          <button className={`pill${filter === '' ? ' on' : ''}`} aria-pressed={filter === ''} onClick={() => setFilter('')}>All <span>{total}</span></button>
          {STATUSES.map((s) => (
            <button key={s} className={`pill${filter === s ? ' on' : ''}`} aria-pressed={filter === s} onClick={() => setFilter(filter === s ? '' : s)}>
              {s} <span>{stats[s] ?? 0}</span>
            </button>
          ))}
        </div>

        {error && <p className="errors banner" role="alert">{error}</p>}

        {loading ? (
          <p className="loading">Loading your applications…</p>
        ) : apps.length === 0 ? (
          <div className="empty">
            <h2>{search || filter ? 'No applications match your search' : 'No applications yet'}</h2>
            <p>{search || filter ? 'Try a different keyword or clear the status filter.' : 'Add the first job you are interested in and track it from wishlist to offer.'}</p>
            {!search && !filter && <button className="primary" onClick={() => setModal('new')}>Add your first application</button>}
          </div>
        ) : (
          <div className="split">
            <ul className="results">
              {apps.map((a) => (
                <li key={a._id} className={`job${selected && selected._id === a._id ? ' sel' : ''}`} tabIndex={0} onClick={() => pick(a)} onKeyDown={(e) => e.key === 'Enter' && pick(a)}>
                  <h3>{a.role}</h3>
                  <p className="co">{a.company}</p>
                  <span className={`badge s-${a.status}`}>{a.status}</span>
                  {a.notes && <p className="notes">{a.notes}</p>}
                  <p className="meta">Added {ago(a.appliedDate)}</p>
                </li>
              ))}
            </ul>

            {selected && (
              <aside className={`detail${detailOpen ? ' open' : ''}`}>
                <button className="back" onClick={() => setDetailOpen(false)}>← Back to list</button>
                <h2>{selected.role}</h2>
                <p className="d-co">{selected.company}</p>
                <p className="d-sub"><span className={`badge s-${selected.status}`}>{selected.status}</span> Applied on {fmt(selected.appliedDate)}</p>
                <div className="d-actions">
                  {selected.link && <a className="btn primary" href={selected.link} target="_blank" rel="noreferrer">View job post</a>}
                  <button onClick={() => setModal(selected)}>Edit</button>
                  <button className="danger" onClick={() => remove(selected._id)}>Delete</button>
                </div>

                <h4>Application progress</h4>
                <ol className="steps">
                  {STATUSES.map((s, i) => (
                    <li key={s}>
                      <button className={`step s-${s}${!rejected && i < idx ? ' done' : ''}${i === idx ? ' now' : ''}`} onClick={() => changeStatus(selected, s)}>{s}</button>
                    </li>
                  ))}
                </ol>

                <h4>Notes</h4>
                <p className="d-notes">{selected.notes || 'No notes yet. Use Edit to add some.'}</p>

                <h4>Details</h4>
                <dl>
                  <dt>Company</dt><dd>{selected.company}</dd>
                  <dt>Job link</dt><dd>{selected.link ? <a href={selected.link} target="_blank" rel="noreferrer">{selected.link}</a> : 'Not added'}</dd>
                  <dt>Last updated</dt><dd>{fmt(selected.updatedAt)}</dd>
                </dl>
              </aside>
            )}
          </div>
        )}
      </main>

      {modal && (
        <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && setModal(null)}>
          <div className="modal" role="dialog" aria-modal="true">
            <ApplicationForm editing={modal === 'new' ? null : modal} onSubmit={save} onCancel={() => setModal(null)} />
          </div>
        </div>
      )}
      {notice && <div className="toast" role="status">{notice}</div>}
    </>
  );
}