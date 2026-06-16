import Link from "next/link";
import { SIGN_UP_URL } from "@/lib/constants";

type SignUpButtonProps = {
  className?: string;
  fullWidth?: boolean;
  children?: React.ReactNode;
};

export function SignUpButton({
  className = "",
  fullWidth = false,
  children = "Sign Up",
}: SignUpButtonProps) {
  return (
    <Link
      href={SIGN_UP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-signup ${fullWidth ? "w-full" : ""} ${className}`}
    >
      {children}
    </Link>
  );
}
