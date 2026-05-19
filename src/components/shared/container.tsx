import { cn } from "@/lib/utils";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-max-width px-margin-mobile md:px-margin-desktop",
        className,
      )}
    >
      {children}
    </div>
  );
}
