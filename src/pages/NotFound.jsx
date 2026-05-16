import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
    <p className="text-7xl font-black text-gray-100">404</p>
    <h1 className="text-2xl font-bold text-gray-900 mt-2">Page not found</h1>
    <p className="mt-2 text-gray-500">The page you're looking for doesn't exist.</p>
    <Link to="/" className="mt-6 btn-primary">Go Home</Link>
  </div>
);

export default NotFound;
