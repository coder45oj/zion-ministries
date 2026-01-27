"use client";

import React, { createContext, useContext, useState } from "react";

type CollapsibleContextType = {
  open: boolean;
  toggle: () => void;
};

const CollapsibleContext = createContext<CollapsibleContextType | null>(null);

export const Collapsible = ({
  children,
  defaultOpen = false,
}: {
  children: React.ReactNode;
  defaultOpen?: boolean;
}) => {
  const [open, setOpen] = useState(!!defaultOpen);
  const toggle = () => setOpen((v) => !v);

  return (
    <CollapsibleContext.Provider value={{ open, toggle }}>
      {children}
    </CollapsibleContext.Provider>
  );
};

export const CollapsibleTrigger = ({
  children,
  asChild = false,
}: {
  children: React.ReactElement;
  asChild?: boolean;
}) => {
  const ctx = useContext(CollapsibleContext);
  if (!ctx) return null;

  const child = React.Children.only(children) as React.ReactElement;

  return React.cloneElement(child, {
    onClick: (e: any) => {
      if (child.props.onClick) child.props.onClick(e);
      ctx.toggle();
    },
  });
};

export const CollapsibleContent = ({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => {
  const ctx = useContext(CollapsibleContext);
  if (!ctx) return null;

  if (!ctx.open) return null;

  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
};

export default Collapsible;
