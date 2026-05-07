import { Button } from '@/components/ui/button';
import { ThemeContext } from '@/context/ThemeContext';
import React, { use } from 'react';
import { Link, NavLink, Outlet } from 'react-router';

const MainLayout = () => {
  // Use Context => Special Hook (React v19 use API)
  const { theme, setTheme } = use(ThemeContext);

  return (
    <>
      <div
        className='min-h-screen flex flex-col '
        style={{
          background: theme === 'light' ? '#fff' : '#333',
          color: theme === 'light' ? '#000' : '#fff',
        }}>
        <nav className='sticky top-0 z-10 w-full border-b shadow-sm p-4'>
          <ul className='container mx-auto flex justify-between items-center'>
            <li>
              {/* <Link to='/'>Home</Link> */}
              <NavLink
                to='/'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Home
              </NavLink>
            </li>
            <li>
              {/* <Link to='/login'>Login</Link> */}{' '}
              <NavLink
                to='/login'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Login
              </NavLink>
            </li>
            <li>
              {/* <Link to='/register'>Register</Link> */}{' '}
              <NavLink
                to='/register'
                className={({ isActive }) =>
                  `font-medium ${isActive ? 'text-blue-600' : 'hover:text-blue-600'}`
                }>
                Register
              </NavLink>
            </li>
            <li>
              <Button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                ☀️/🌙
              </Button>
            </li>
          </ul>
        </nav>
        <main className='container grow mx-auto p-10 max-w-3xl'>
          <Outlet /> {/* Placeholder for the injected component from Route */}
        </main>

        <footer className='border-t p-6 text-center text-sm '>
          <p>© 2026 ITI by ELDash with 💖</p>
        </footer>
      </div>
    </>
  );
};

export default MainLayout;
