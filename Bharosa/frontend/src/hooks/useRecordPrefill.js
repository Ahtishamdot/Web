import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getRecord } from '../api.js';
import { FORMS } from '../schemas.js';

// A link like /forms/editService?serviceId=2 loads record #2 with GET and fills the form.
export default function useRecordPrefill(action, resource, idField, reset, setMessage) {
  const [params] = useSearchParams();
  const id = params.get(idField);
  useEffect(() => {
    if (!id) return;
    let active = true;
    getRecord(resource, id)
      .then(({ data: { record } }) => {
        if (!active) return;
        const values = {};
        for (const key of Object.keys(FORMS[action].fields)) {
          values[key] = key === idField ? record.id : (record[key] ?? (key === 'confirm' ? false : ''));
        }
        reset(values);
      })
      .catch(err => {
        if (active) setMessage({ ok: false, text: err.response?.data?.message ?? 'Cannot load this record.' });
      });
    return () => { active = false; };
  }, [id, action, resource, idField, reset, setMessage]);
}
