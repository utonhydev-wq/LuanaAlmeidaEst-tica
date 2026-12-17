import { useEffect, useState } from 'react';
import { getClinicStatus, type ClinicStatus } from '../utils/businessHours';

export function useClinicStatus(): ClinicStatus {
  const [status, setStatus] = useState<ClinicStatus>(() => getClinicStatus());

  useEffect(() => {
    const update = () => setStatus(getClinicStatus());
    const intervalId = window.setInterval(update, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return status;
}
