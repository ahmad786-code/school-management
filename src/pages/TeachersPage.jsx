import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import DataState from '../components/ui/DataState';
import { Input } from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Table from '../components/ui/Table';
import { useCollection } from '../hooks/useCollection';
import { createDocument, deleteDocument, updateDocument } from '../services/firestoreService';

const initialForm = { name: '', email: '', phone: '', subjects: '', classNames: '' };

export default function TeachersPage() {
  const teachers = useCollection('teachers');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(initialForm);

  function startEdit(row) { setEditing(row); setForm({ name: row.name || '', email: row.email || '', phone: row.phone || '', subjects: (row.subjects || []).join(', '), classNames: (row.classNames || []).join(', ') }); setOpen(true); }
  function startCreate() { setEditing(null); setForm(initialForm); setOpen(true); }

  async function save(e) {
    e.preventDefault();
    const payload = { ...form, subjects: form.subjects.split(',').map((s) => s.trim()).filter(Boolean), classNames: form.classNames.split(',').map((s) => s.trim()).filter(Boolean) };
    if (editing) await updateDocument('teachers', editing.id, payload); else await createDocument('teachers', payload);
    setOpen(false); await teachers.reload();
  }

  async function remove(row) { if (!confirm(`Delete ${row.name}?`)) return; await deleteDocument('teachers', row.id); await teachers.reload(); }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3"><div><h1 className="text-2xl font-bold">Teachers</h1><p className="text-sm text-slate-500">Manage teacher profiles and assigned subjects.</p></div><Button onClick={startCreate}>Add Teacher</Button></div>
      <Card><DataState loading={teachers.loading} error={teachers.error} empty={!teachers.data.length}><Table rows={teachers.data} columns={[{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'phone', label: 'Phone' }, { key: 'subjects', label: 'Subjects', render: (row) => (row.subjects || []).join(', ') }, { key: 'classNames', label: 'Classes', render: (row) => (row.classNames || []).join(', ') }]} renderActions={(row) => <div className="space-x-2"><Button variant="secondary" onClick={() => startEdit(row)}>Edit</Button><Button variant="danger" onClick={() => remove(row)}>Delete</Button></div>} /></DataState></Card>
      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Teacher' : 'Add Teacher'}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2"><Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /><Input label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /><Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /><Input label="Subjects comma separated" value={form.subjects} onChange={(e) => setForm({ ...form, subjects: e.target.value })} /><Input label="Classes comma separated" value={form.classNames} onChange={(e) => setForm({ ...form, classNames: e.target.value })} /><div className="sm:col-span-2"><Button>Save Teacher</Button></div></form>
      </Modal>
    </div>
  );
}
