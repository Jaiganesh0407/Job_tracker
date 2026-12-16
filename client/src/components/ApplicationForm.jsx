import { useState, useEffect } from 'react';
import { STATUSES } from '../api';

const empty = { company: '', role: '', status: 'Wishlist', link: '', appliedDate: '', notes: '' };

export default function ApplicationForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(editing ? { ...empty, ...editing, appliedDate: (editing.appliedDate || '').slice(0, 10) } : empty);
    setErrors([]);
  }, [editing]);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors([]);
    try {
      await onSubmit({ ...form, appliedDate: form.appliedDate || undefined });
    } catch (err) {
      setErrors(err.details.length ? err.details : [err.message]);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h2>{editing ? 'Edit application' : 'New application'}</h2>
      <div className="row">
        <label>Company<input name="company" value={form.company} onChange={set} autoFocus /></label>
        <label>Role<input name="role" value={form.role} onChange={set} /></label>
      </div>
      <div className="row">
        <label>Status
          <select name="status" value={form.status} onChange={set}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>Date applied<input type="date" name="appliedDate" value={form.appliedDate} onChange={set} /></label>
      </div>
      <label>Job link<input name="link" placeholder="https://" value={form.link} onChange={set} /></label>
      <label>Notes<textarea name="notes" rows="3" value={form.notes} onChange={set} /></label>
      {errors.length > 0 && <ul className="errors" role="alert">{errors.map((m) => <li key={m}>{m}</li>)}</ul>}
      <div className="form-actions">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button className="primary" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Add application'}</button>
      </div>
    </form>
  );
}