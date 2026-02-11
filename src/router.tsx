import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';

import { AppLayout } from '@/components';

const DashboardPage = lazy(() =>
  import('@/pages/dashboard.page').then((m) => ({ default: m.DashboardPage })),
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <AppLayout>
        <DashboardPage />
      </AppLayout>
    ),
  },
]);
