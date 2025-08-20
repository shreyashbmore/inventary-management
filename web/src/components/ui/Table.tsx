export function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded border">
      <table className="w-full text-sm">
        {children}
      </table>
    </div>
  );
}

export function Th({ children }: { children: React.ReactNode }) {
  return <th className="text-left bg-neutral-50 border-b px-3 py-2 font-medium">{children}</th>;
}

export function Td({ children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className="border-b px-3 py-2" {...props}>{children}</td>;
}

