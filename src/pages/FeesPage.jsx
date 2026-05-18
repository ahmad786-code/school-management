import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import DataState from '../components/ui/DataState';
import { Input, Select } from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Table from '../components/ui/Table';
import { useCollection } from '../hooks/useCollection';
import { createDocument, updateDocument } from '../services/firestoreService';
import { currentMonth, formatPKR } from '../utils/formatters';

const initialForm = { studentId: '', month: currentMonth(), amount: '', status: 'unpaid', note: '' };

export default function FeesPage() {
  const fees = useCollection('fees');
  const students = useCollection('students');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(initialForm);

  function studentName(id) { return students.data.find((s) => s.id === id)?.name || '-'; }
  function startCreate() { setEditing(null); setForm(initialForm); setOpen(true); }
  function startEdit(row) { setEditing(row); setForm({ studentId: row.studentId || '', month: row.month || currentMonth(), amount: row.amount || '', status: row.status || 'unpaid', note: row.note || '' }); setOpen(true); }
  async function save(e) { e.preventDefault(); const payload = { ...form, amount: Number(form.amount || 0), studentName: studentName(form.studentId) }; if (editing) await updateDocument('fees', editing.id, payload); else await createDocument('fees', payload); setOpen(false); await fees.reload(); }

  return <div className="space-y-6"><div className="flex items-center justify-between"><div><h1 className="text-2xl font-bold">Fees</h1><p className="text-sm text-slate-500">Track monthly fee paid and unpaid status.</p></div><Button onClick={startCreate}>Add Fee</Button></div><Card><DataState loading={fees.loading || students.loading} error={fees.error || students.error} empty={!fees.data.length}><Table rows={fees.data} columns={[{ key: 'studentId', label: 'Student', render: (row) => row.studentName || studentName(row.studentId) }, { key: 'month', label: 'Month' }, { key: 'amount', label: 'Amount', render: (row) => formatPKR(row.amount) }, { key: 'status', label: 'Status' }, { key: 'note', label: 'Note' }]} renderActions={(row) => <Button variant="secondary" onClick={() => startEdit(row)}>Edit</Button>} /></DataState></Card><Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Fee' : 'Add Fee'}><form onSubmit={save} className="grid gap-4 sm:grid-cols-2"><Select label="Student" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} required><option value="">Select student</option>{students.data.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</Select><Input label="Month" type="month" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} required /><Input label="Amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required /><Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option value="paid">Paid</option><option value="unpaid">Unpaid</option></Select><Input label="Note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /><div className="sm:col-span-2"><Button>Save Fee</Button></div></form></Modal></div>;
}
