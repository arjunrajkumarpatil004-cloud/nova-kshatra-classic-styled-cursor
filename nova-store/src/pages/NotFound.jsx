import { Link } from 'react-router-dom';

export default function NotFound({ message = 'The page you are looking for does not exist.' }) {
  return (
    <div className="container-x py-24 text-center">
      <p className="font-display text-5xl text-muted">404</p>
      <h1 className="mt-4 text-2xl">Page not found</h1>
      <p className="mt-2 text-sm text-muted">{message}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/" className="btn-outline">
          Go home
        </Link>
        <Link to="/shop" className="btn-primary">
          Browse the shop
        </Link>
      </div>
    </div>
  );
}
