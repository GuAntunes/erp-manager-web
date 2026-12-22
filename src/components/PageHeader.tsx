import type { ReactNode } from 'react';

type Props = {
  title: string;
  actions?: ReactNode;
};

export function PageHeader({ title, actions }: Props) {
  return (
    <header className="page-header">
      <h2>{title}</h2>
      {actions ? <div>{actions}</div> : null}
    </header>
  );
}