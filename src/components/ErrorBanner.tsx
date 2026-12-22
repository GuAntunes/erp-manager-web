type Props = {
  message: string;
};

export function ErrorBanner({ message }: Props) {
  if (!message) {
    return null;
  }
  return <div className="error-banner">{message}</div>;
}