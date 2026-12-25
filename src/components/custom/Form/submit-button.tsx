import { cloneElement, type ComponentProps, type ReactElement } from "react";
import { useFormContext } from "react-hook-form";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

type ButtonProps = ComponentProps<typeof Button>;

type SubmitButtonProps = {
  label: string;
  icon?: ReactElement<{ className?: string }>;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
};

export const SubmitButton = ({
  label,
  icon,
  variant = "default",
  size = "default",
}: SubmitButtonProps) => {
  const {
    formState: { isSubmitting },
  } = useFormContext();

  return (
    <Button
      type="submit"
      variant={variant}
      size={size}
      disabled={isSubmitting}
      aria-busy={isSubmitting}
    >
      {isSubmitting ? (
        <LoaderCircle className="h-4 w-4 animate-spin" />
      ) : icon ? (
        <>{cloneElement(icon, { className: "h-4 w-4" })}</>
      ) : null}
      {label}
    </Button>
  );
};
