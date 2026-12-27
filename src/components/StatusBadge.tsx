import type { SaleStatus } from '../api/types';

const LABELS: Record<SaleStatus, string> = {
  DRAFT: 'Rascunho',
  CONFIRMED: 'Confirmada',
  CANCELLED: 'Cancelada',
};

type Props = {
  status: SaleStatus;
};

export function StatusBadge({ status }: Props) {
  return (
    <span className={`status-badge status-badge--${status.toLowerCase()}`}>{LABELS[status]}</span>
  );
}