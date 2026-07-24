import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router/dom";

import { DataProvider } from './context/DataContext.jsx';
import router from './router.jsx';

import './index.css'


createRoot(document.getElementById('root')).render(
  <DataProvider>
    <RouterProvider router={router} />
  </DataProvider>
);
