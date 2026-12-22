import type { ReactNode } from 'react';

type Props = {
  label: string;
  htmlFor: string;
  children: ReactNode;
  checkbox?: boolean;
};

export function FormField({ label, htmlFor, children, checkbox }: Props) {
  return (
    <div className={`form-field${checkbox ? ' checkbox' : ''}`}>
      {checkbox ? (
        <label htmlFor={htmlFor}>
          {children}
          {label}
        </label>
      ) : (
        <>
          <label htmlFor={htmlFor}>{label}</label>
          {children}
        </>
      )}
    </div>
  );
}