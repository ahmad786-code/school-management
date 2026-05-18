import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import DataState from '../components/ui/DataState';
import { Input, Select } from '../components/ui/Input';
import Table from '../components/ui/Table';
import { useCollection } from '../hooks/useCollection';
import { createDocument } from '../services/firestoreService';
import { todayISO } from '../utils/formatters';

export default function AttendancePage() {
  const students = useCollection('students');
  const classes = useCollection('classes');
  const attendance = useCollection('attendance');
  const [classId, setClassId] = useState('');
  const [date, setDate] = useState(todayISO());
  const [marks, setMarks] = useState({});

  const filtered = classId ? students.data.filter((s) => s.classId === classId) : students.data;

  function className(id) { return classes.data.find((c) => c.id === id)?.name || '-'; }

  async function save() {
    const rows = filtered.map((student) => ({ studentId: student.id, studentName: student.name, classId: student.classId, date, status: marks[student.id] || 'present' }));
    await Promise.all(rows.map((row) => createDocument('attendance', row)));
    setMarks({});
    await attendance.reload();
    alert('Attendance saved');
  }

  return <div className="space-y-6"><div><h1 className="text-2xl font-bold">Attendance</h1><p className="text-sm text-slate-500">Mark daily attendance by class.</p></div><Card title="Mark Attendance"><div className="mb-4 grid gap-4 sm:grid-cols-3"><Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} /><Select label="Class" value={classId} onChange={(e) => setClassId(e.target.value)}><option value="">All classes</option>{classes.data.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</Select><div className="flex items-end"><Button onClick={save} disabled={!filtered.length}>Save Attendance</Button></div></div><DataState loading={students.loading || classes.loading} error={students.error || classes.error} empty={!filtered.length}><Table rows={filtered} columns={[{ key: 'name', label: 'Student' }, { key: 'classId', label: 'Class', render: (row) => className(row.classId) }, { key: 'status', label: 'Status', render: (row) => <select className="rounded-xl border border-slate-200 px-3 py-2" value={marks[row.id] || 'present'} onChange={(e) => setMarks({ ...marks, [row.id]: e.target.value })}><option value="present">Present</option><option value="absent">Absent</option><option value="leave">Leave</option></select> }]} /></DataState></Card><Card title="Attendance History"><Table rows={attendance.data.slice(0, 20)} columns={[{ key: 'date', label: 'Date' }, { key: 'studentName', label: 'Student' }, { key: 'status', label: 'Status' }]} /></Card></div>;
}
