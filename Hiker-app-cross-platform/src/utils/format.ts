export const displayValue = (v: string): string => v.trim() || 'Not provided';
export const formatDate = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(
    2,
    '0',
  )}`;
export const parseDate = (v: string): Date => {
  const d = new Date(`${v}T12:00:00`);
  return Number.isNaN(d.getTime()) ? new Date() : d;
};
