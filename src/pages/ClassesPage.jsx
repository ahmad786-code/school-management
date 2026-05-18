import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import DataState from '../components/ui/DataState';
import { Input } from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Table from '../components/ui/Table';
import { useCollection } from '../hooks/useCollection';
import { createDocument, deleteDocument, updateDocument } from '../services/firestoreService';

const initialForm = { name: '', section: '', monthlyFee: '', room: '' };

export default function ClassesPage() {
  const classes = useCollection('classes');
  const students = useCollection('students');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(initialForm);

  function countStudents(classId) { return students.data.filter((s) => s.classId === classId).length; }
  function startCreate() { setEditing(null); setForm(initialForm); setOpen(true); }
  function startEdit(row) { setEditing(row); setForm({ name: row.name || '', section: row.section || '', monthlyFee: row.monthlyFee || '', room: row.room || '' }); setOpen(true); }
  async function save(e) { e.preventDefault(); const payload = { ...form, monthlyFee: Number(form.monthlyFee || 0) }; if (editing) await updateDocument('classes', editing.id, payload); else await createDocument('classes', payload); setOpen(false); await classes.reload(); }
  async function remove(row) { if (!confirm(`Delete ${row.name}?`)) return; await deleteDocument('classes', row.id); await classes.reload(); }

  return <div className="space-y-6"><div className="flex items-center justify-between gap-3"><div><h1 className="text-2xl font-bold">Classes</h1><p className="text-sm text-slate-500">Create classes like Nursery, 1st, 2nd, Matric.</p></div><Button onClick={startCreate}>Add Class</Button></div><Card><DataState loading={classes.loading || students.loading} error={classes.error || students.error} empty={!classes.data.length}><Table rows={classes.data} columns={[{ key: 'name', label: 'Class' }, { key: 'section', label: 'Section' }, { key: 'monthlyFee', label: 'Monthly Fee' }, { key: 'room', label: 'Room' }, { key: 'students', label: 'Students', render: (row) => countStudents(row.id) }]} renderActions={(row) => <div className="space-x-2"><Button variant="secondary" onClick={() => startEdit(row)}>Edit</Button><Button variant="danger" onClick={() => remove(row)}>Delete</Button></div>} /></DataState></Card><Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Class' : 'Add Class'}><form onSubmit={save} className="grid gap-4 sm:grid-cols-2"><Input label="Class Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /><Input label="Section" value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })} /><Input label="Monthly Fee" type="number" value={form.monthlyFee} onChange={(e) => setForm({ ...form, monthlyFee: e.target.value })} /><Input label="Room" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} /><div className="sm:col-span-2"><Button>Save Class</Button></div></form></Modal></div>;
}
