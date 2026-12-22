import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  const combinedClassName = className ? `layout-container ${className}` : "layout-container";

  return <div className={combinedClassName}>{children}</div>;
}
