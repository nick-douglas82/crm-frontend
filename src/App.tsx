import { Link, Outlet } from '@tanstack/react-router'

export default function App() {
  return (
    <main>
      <nav>
        <Link to="/">Home</Link>{' '}
        <Link to="/login">Login</Link>
      </nav>
      <Outlet />
    </main>
  )
}
