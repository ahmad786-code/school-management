import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import DataState from '../components/ui/DataState';
import { Input, Textarea } from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { useCollection } from '../hooks/useCollection';
import { createDocument, deleteDocument } from '../services/firestoreService';
import { useAuthStore } from '../store/authStore';
import { ROLES } from '../constants/roles';

export default function AnnouncementsPage() {
  const announcements = useCollection('announcements');
  const role = useAuthStore((state) => state.profile?.role);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', message: '' });

  async function save(e) { e.preventDefault(); await createDocument('announcements', form); setForm({ title: '', message: '' }); setOpen(false); await announcements.reload(); }
  async function remove(id) { if (!confirm('Delete announcement?')) return; await deleteDocument('announcements', id); await announcements.reload(); }

  return <div className="space-y-6"><div className="flex items-center justify-between"><div><h1 className="text-2xl font-bold">Announcements</h1><p className="text-sm text-slate-500">School notices visible to all users.</p></div>{role === ROLES.ADMIN && <Button onClick={() => setOpen(true)}>Post Notice</Button>}</div><DataState loading={announcements.loading} error={announcements.error} empty={!announcements.data.length}>{announcements.data.map((notice) => <Card key={notice.id}><div className="flex items-start justify-between gap-4"><div><h2 className="font-bold text-slate-900">{notice.title}</h2><p className="mt-2 text-sm text-slate-600">{notice.message}</p></div>{role === ROLES.ADMIN && <Button variant="danger" onClick={() => remove(notice.id)}>Delete</Button>}</div></Card>)}</DataState><Modal open={open} onClose={() => setOpen(false)} title="Post Announcement"><form onSubmit={save} className="space-y-4"><Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /><Textarea label="Message" rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required /><Button>Publish</Button></form></Modal></div>;
}
