import Spinner from './Spinner';

export default function DataState({ loading, error, empty, children }) {
  if (loading) return <div className="grid min-h-32 place-items-center"><Spinner /></div>;
  if (error) return <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700">{error}</div>;
  if (empty) return <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">No records found.</div>;
  return children;
}
