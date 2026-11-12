import { useEffect, useState } from 'react';
import { getRecords } from '../api.js';

// Category options come from GET /api/categories, including categories added by admin.
export default function useCategories() {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    let active = true;
    getRecords('categories')
      .then(res => { if (active) setCategories(res.data.records.map(row => row.name)); })
      .catch(err => console.warn('Could not load categories:', err.message));
    return () => { active = false; };
  }, []);
  return categories;
}
