import { useParams } from 'react-router-dom';
import Card from '../components/ui/Card';
import DataState from '../components/ui/DataState';
import Table from '../components/ui/Table';
import { useCollection } from '../hooks/useCollection';
import { fsQuery } from '../services/firestoreService';
import { formatPKR } from '../utils/formatters';

export default function StudentProfilePage() {
  const { id } = useParams();
  const students = useCollection('students');
  const classes = useCollection('classes');
  const fees = useCollection('fees', [fsQuery.where('studentId', '==', id)]);
  const results = useCollection('results', [fsQuery.where('studentId', '==', id)]);
  const attendance = useCollection('attendance', [fsQuery.where('studentId', '==', id)]);
  const student = students.data.find((item) => item.id === id);
  const cls = classes.data.find((item) => item.id === student?.classId);

  return (
    <div className="space-y-6">
      <DataState loading={students.loading || classes.loading} error={students.error || classes.error} empty={!student}>
        {student && <>
          <Card title="Student Profile">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Info label="Name" value={student.name} />
              <Info label="Father Name" value={student.fatherName} />
              <Info label="Class" value={cls?.name || '-'} />
              <Info label="Contact" value={student.phone || '-'} />
              <Info label="Fee Status" value={student.feeStatus || '-'} />
              <Info label="Address" value={student.address || '-'} />
            </div>
          </Card>
          <Card title="Fee Records">
            <Table rows={fees.data} columns={[{ key: 'month', label: 'Month' }, { key: 'amount', label: 'Amount', render: (row) => formatPKR(row.amount) }, { key: 'status', label: 'Status' }]} />
          </Card>
          <Card title="Results">
            <Table rows={results.data} columns={[{ key: 'exam', label: 'Exam' }, { key: 'subject', label: 'Subject' }, { key: 'marks', label: 'Marks' }, { key: 'grade', label: 'Grade' }]} />
          </Card>
          <Card title="Attendance History">
            <Table rows={attendance.data} columns={[{ key: 'date', label: 'Date' }, { key: 'status', label: 'Status' }]} />
          </Card>
        </>}
      </DataState>
    </div>
  );
}

function Info({ label, value }) {
  return <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs text-slate-500">{label}</p><p className="font-semibold text-slate-900">{value}</p></div>;
}
