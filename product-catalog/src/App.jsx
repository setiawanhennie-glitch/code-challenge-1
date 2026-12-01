import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import CatalogPage from './pages/CatalogPage';
import { catalogLoader } from './data/loader';

const router = createBrowserRouter([
  {
    path: '/',
    element: <CatalogPage />,
    loader: catalogLoader,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}
export default App;