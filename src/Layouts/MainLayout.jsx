import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../Components/Navbar';
import { Outlet, useLocation } from 'react-router';
import Footer from '../Components/Footer';
import Loader from '../Pages/Loader';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MainLayout = () => {
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const prevPath = useRef(location.pathname);

  const routesWithLoader = ['/', '/error', '/notfound', '/register', '/login', '/update-group', '/my-groups', '/create-group', '/all-groups', '/group'];

  const shouldShowLoader = (pathname) => {
    return routesWithLoader.some(route =>
      pathname === route || pathname.startsWith(route + '/') || (route === '*' && pathname === '/notfound')
    );
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const from = prevPath.current;
    const to = location.pathname;

    const fromNeedsLoader = shouldShowLoader(from);
    const toNeedsLoader = shouldShowLoader(to);

    if (from !== to && (fromNeedsLoader || toNeedsLoader)) {
      setLoading(true);
      const timer = setTimeout(() => {
        setLoading(false);
      }, 1500);

      prevPath.current = to;

      return () => clearTimeout(timer);
    } else {
      prevPath.current = to;
    }
  }, [location.pathname]);

  // Hide Navbar and Footer on '/notfound' and on any unknown route (ErrorRoute)
  const hideLayoutPages = ['/notfound'];

  // List of known base routes (adjust if adding more routes)
  const knownRoutes = ['/', '/all-groups', '/create-group', '/my-groups', '/group', '/update-group', '/login', '/register', '/notfound'];

  // Hide layout if on /notfound OR if path does not start with any known route (means ErrorRoute page)
  const isLayoutHidden =
    hideLayoutPages.includes(location.pathname) ||
    !knownRoutes.some(route =>
      location.pathname === route || location.pathname.startsWith(route + '/')
    );

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      {loading ? (
        <Loader />
      ) : (
        <div className="poppins flex flex-col min-h-screen">
          {!isLayoutHidden && <Navbar />}
          <div className="flex-1 bg-gray-100">
            <Outlet />
          </div>
          {!isLayoutHidden && <Footer />}
        </div>
      )}
    </>
  );
};

export default MainLayout;
