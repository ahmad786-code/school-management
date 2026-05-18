import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import DataState from '../components/ui/DataState';
import { Input, Select } from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Table from '../components/ui/Table';
import { useCollection } from '../hooks/useCollection';
import { createDocument, deleteDocument, updateDocument } from '../services/firestoreService';

const initialForm = { name: '', fatherName: '', classId: '', phone: '', address: '', feeStatus: 'unpaid' };

export default function StudentsPage() {
  const students = useCollection('students');
  const classes = useCollection('classes');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  function className(id) {
    return classes.data.find((item) => item.id === id)?.name || '-';
  }

  function startCreate() {
    setEditing(null);
    setForm(initialForm);
    setOpen(true);
  }

  function startEdit(row) {
    setEditing(row);
    setForm({ name: row.name || '', fatherName: row.fatherName || '', classId: row.classId || '', phone: row.phone || '', address: row.address || '', feeStatus: row.feeStatus || 'unpaid' });
    setOpen(true);
  }

  async function save(event) {
    event.preventDefault();
    setSaving(true);
    try {
      if (editing) await updateDocument('students', editing.id, form);
      else await createDocument('students', form);
      setOpen(false);
      await students.reload();
    } finally {
      setSaving(false);
    }
  }

  async function remove(row) {
    if (!confirm(`Delete ${row.name}?`)) return;
    await deleteDocument('students', row.id);
    await students.reload();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Students</h1>
          <p className="text-sm text-slate-500">Manage admissions, class assignment, and contact details.</p>
        </div>
        <Button onClick={startCreate}>Add Student</Button>
      </div>
      <Card>
        <DataState loading={students.loading || classes.loading} error={students.error || classes.error} empty={!students.data.length}>
          <Table
            rows={students.data}
            columns={[
              { key: 'name', label: 'Name', render: (row) => <Link className="font-semibold text-blue-700" to={`/students/${row.id}`}>{row.name}</Link> },
              { key: 'fatherName', label: 'Father Name' },
              { key: 'classId', label: 'Class', render: (row) => className(row.classId) },
              { key: 'phone', label: 'Contact' },
              { key: 'feeStatus', label: 'Fee Status' },
            ]}
            renderActions={(row) => <div className="space-x-2"><Button variant="secondary" onClick={() => startEdit(row)}>Edit</Button><Button variant="danger" onClick={() => remove(row)}>Delete</Button></div>}
          />
        </DataState>
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Student' : 'Add Student'}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <Input label="Student Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Father Name" value={form.fatherName} onChange={(e) => setForm({ ...form, fatherName: e.target.value })} required />
          <Select label="Class" value={form.classId} onChange={(e) => setForm({ ...form, classId: e.target.value })} required>
            <option value="">Select class</option>
            {classes.data.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </Select>
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="03XX-XXXXXXX" />
          <Select label="Fee Status" value={form.feeStatus} onChange={(e) => setForm({ ...form, feeStatus: e.target.value })}>
            <option value="paid">Paid</option><option value="unpaid">Unpaid</option>
          </Select>
          <Input label="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <div className="sm:col-span-2"><Button disabled={saving}>{saving ? 'Saving...' : 'Save Student'}</Button></div>
        </form>
      </Modal>
    </div>
  );
}
