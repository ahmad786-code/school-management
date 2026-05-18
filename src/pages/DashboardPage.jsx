import { BookOpen, CalendarCheck, GraduationCap, ReceiptText, UsersRound } from 'lucide-react';
import Card from '../components/ui/Card';
import DataState from '../components/ui/DataState';
import { useCollection } from '../hooks/useCollection';
import { currentMonth, formatPKR, todayISO } from '../utils/formatters';

function Stat({ icon: Icon, label, value }) {
  return (
    <Card>
      <div className="flex items-center gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Icon size={22} /></div>
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  const students = useCollection('students');
  const teachers = useCollection('teachers');
  const fees = useCollection('fees');
  const attendance = useCollection('attendance');
  const announcements = useCollection('announcements');

  const month = currentMonth();
  const today = todayISO();
  const monthlyFees = fees.data.filter((fee) => fee.month === month);
  const collected = monthlyFees.filter((fee) => fee.status === 'paid').reduce((sum, fee) => sum + Number(fee.amount || 0), 0);
  const todayAttendance = attendance.data.filter((row) => row.date === today);
  const present = todayAttendance.filter((row) => row.status === 'present').length;

  const loading = students.loading || teachers.loading || fees.loading || attendance.loading;
  const error = students.error || teachers.error || fees.error || attendance.error;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">Today: {today} · Month: {month}</p>
      </div>
      <DataState loading={loading} error={error}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat icon={GraduationCap} label="Total Students" value={students.data.length} />
          <Stat icon={UsersRound} label="Total Teachers" value={teachers.data.length} />
          <Stat icon={ReceiptText} label="Fees Collected" value={formatPKR(collected)} />
          <Stat icon={CalendarCheck} label="Present Today" value={`${present}/${todayAttendance.length || 0}`} />
        </div>
      </DataState>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Attendance Overview">
          <p className="text-sm text-slate-600">Marked today: <strong>{todayAttendance.length}</strong></p>
          <p className="text-sm text-slate-600">Present: <strong>{present}</strong></p>
          <p className="text-sm text-slate-600">Absent: <strong>{todayAttendance.filter((row) => row.status === 'absent').length}</strong></p>
        </Card>
        <Card title="Latest Announcements">
          <div className="space-y-3">
            {announcements.data.slice(0, 4).map((notice) => (
              <div key={notice.id} className="rounded-2xl bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">{notice.title}</p>
                <p className="text-sm text-slate-500">{notice.message}</p>
              </div>
            ))}
            {!announcements.data.length && <p className="text-sm text-slate-500">No announcements yet.</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}
