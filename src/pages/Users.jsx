import { useAppStore } from '@/store/zustand/useAppStore';
import { useEffect } from 'react';
import { redirect, useLoaderData } from 'react-router';

export async function loader() {
  const res = await fetch('/api/me');

  if (res.status === 401) {
    throw redirect('/login');
  }

  const user = await res.json();

  return { user };
}

export const Component = () => {
  const { user } = useLoaderData();
  const setUser = useAppStore((s) => s.setUser);

  useEffect(() => {
    setUser(user);
  }, [user]);

  return <h2>Welcome {user.name}</h2>;
};
