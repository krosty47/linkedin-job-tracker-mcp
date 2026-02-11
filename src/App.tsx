import { Suspense, type ReactNode } from 'react';
import { RouterProvider } from 'react-router-dom';

import { router } from './router';

const App = (): ReactNode => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gray-950 text-gray-400">
          Loading...
        </div>
      }
    >
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;
