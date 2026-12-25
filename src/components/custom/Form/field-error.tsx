type FieldErrorProps = {
  message?: string;
};

export const FieldError = ({ message }: FieldErrorProps) => {
  if (!message) return null;

  return <p className="text-xs text-red-500">{message}</p>;
};
