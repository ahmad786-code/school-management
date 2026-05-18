import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import DataState from '../components/ui/DataState';
import { Input, Select } from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Table from '../components/ui/Table';
import { useCollection } from '../hooks/useCollection';
import { createDocument, updateDocument } from '../services/firestoreService';

const initialForm = { studentId: '', exam: '', subject: '', marks: '', totalMarks: '100', grade: '' };

export default function ResultsPage() {
  const results = useCollection('results');
  const students = useCollection('students');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(initialForm);

  function studentName(id) { return students.data.find((s) => s.id === id)?.name || '-'; }
  function startCreate() { setEditing(null); setForm(initialForm); setOpen(true); }
  function startEdit(row) { setEditing(row); setForm({ studentId: row.studentId || '', exam: row.exam || '', subject: row.subject || '', marks: row.marks || '', totalMarks: row.totalMarks || '100', grade: row.grade || '' }); setOpen(true); }
  async function save(e) { e.preventDefault(); const payload = { ...form, marks: Number(form.marks || 0), totalMarks: Number(form.totalMarks || 100), studentName: studentName(form.studentId) }; if (editing) await updateDocument('results', editing.id, payload); else await createDocument('results', payload); setOpen(false); await results.reload(); }

  return <div className="space-y-6"><div className="flex items-center justify-between"><div><h1 className="text-2xl font-bold">Results</h1><p className="text-sm text-slate-500">Add exam marks and grades.</p></div><Button onClick={startCreate}>Add Result</Button></div><Card><DataState loading={results.loading || students.loading} error={results.error || students.error} empty={!results.data.length}><Table rows={results.data} columns={[{ key: 'studentId', label: 'Student', render: (row) => row.studentName || studentName(row.studentId) }, { key: 'exam', label: 'Exam' }, { key: 'subject', label: 'Subject' }, { key: 'marks', label: 'Marks', render: (row) => `${row.marks}/${row.totalMarks}` }, { key: 'grade', label: 'Grade' }]} renderActions={(row) => <Button variant="secondary" onClick={() => startEdit(row)}>Edit</Button>} /></DataState></Card><Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Result' : 'Add Result'}><form onSubmit={save} className="grid gap-4 sm:grid-cols-2"><Select label="Student" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} required><option value="">Select student</option>{students.data.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</Select><Input label="Exam" value={form.exam} onChange={(e) => setForm({ ...form, exam: e.target.value })} placeholder="Mid Term" required /><Input label="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required /><Input label="Marks" type="number" value={form.marks} onChange={(e) => setForm({ ...form, marks: e.target.value })} required /><Input label="Total Marks" type="number" value={form.totalMarks} onChange={(e) => setForm({ ...form, totalMarks: e.target.value })} /><Input label="Grade" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} /><div className="sm:col-span-2"><Button>Save Result</Button></div></form></Modal></div>;
}
