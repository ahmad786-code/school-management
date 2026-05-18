import { useCallback, useEffect, useState } from 'react';
import { listDocs } from '../services/firestoreService';

export function useCollection(collectionName, constraints = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const rows = await listDocs(collectionName, constraints);
      setData(rows);
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [collectionName]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}
