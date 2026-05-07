import axios from 'axios';
import React from 'react';
import { useLoaderData } from 'react-router';

export async function loader() {
  const response = await axios.get('https://api.escuelajs.co/api/v1/users/1');
  return response.data;
}

export function ErrorBoundary() {
  return <div>Couldn't load Dashboard data!</div>;
}

const Dashboard = () => {
  const user = useLoaderData();
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Username: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

export default Dashboard;

// export const Component = () => {
//   return <></>;
// };
