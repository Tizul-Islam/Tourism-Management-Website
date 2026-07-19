import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import AllSpots from '../pages/AllSpots';
import AddSpot from '../pages/AddSpot';
import MyList from '../pages/MyList';
import ViewDetails from '../pages/ViewDetails';
import UpdateSpot from '../pages/UpdateSpot';
import CountrySpots from '../pages/CountrySpots';
import Error404 from '../pages/Error404';
import PrivateRoute from './PrivateRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <Error404 />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/all-spots',
        element: <AllSpots />,
      },
      {
        path: '/add-spot',
        element: (
          <PrivateRoute>
            <AddSpot />
          </PrivateRoute>
        ),
      },
      {
        path: '/my-list',
        element: (
          <PrivateRoute>
            <MyList />
          </PrivateRoute>
        ),
      },
      {
        path: '/spot/:id',
        element: (
          <PrivateRoute>
            <ViewDetails />
          </PrivateRoute>
        ),
      },
      {
        path: '/update-spot/:id',
        element: (
          <PrivateRoute>
            <UpdateSpot />
          </PrivateRoute>
        ),
      },
      {
        path: '/country/:country_name',
        element: <CountrySpots />,
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <Register />,
      },
    ],
  },
]);

export default router;
