import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export const AppLayout = ({ children }: Props): ReactNode => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 px-6 py-4">
        <h1 className="text-xl font-bold">LinkedIn Job Tracker</h1>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-6">{children}</main>
    </div>
  );
};
