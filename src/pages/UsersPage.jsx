import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import axios from 'axios';
import { instance } from './AxiosInstance';

const UsersPage = () => {
  // const { id, name } = useParams();

  // Conditional Navigation
  // const navigate = useNavigate();

  // const loggedIn = false;

  // const handleClick = () => {
  //   if (loggedIn) {
  //     navigate('/');
  //   } else {
  //     navigate('/login');
  //   }
  // };

  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        // const response = await fetch('https://api.escuelajs.co/api/v1/users');
        // const data = await response.json();
        setIsLoading(true);
        // const response = await axios.get('https://api.escuelajs.co/api/v1/users');
        const response = await instance.get();

        console.log(response);
        console.log(response.data);

        setUsers(response.data);
      } catch (error) {
        console.log(error);
        setError(error);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  return (
    <>
      {/* <h1>ID: {id}</h1>
      <h2>Name: {name}</h2>

      <Button onClick={handleClick}>Home</Button> */}

      <div>{isLoading && <p>Loading ....</p>}</div>
      <div>{error && <p>{error}</p>}</div>

      <div className='grid grid-cols-3 gap-4'>
        {users.map((user) => (
          <Link to={`/users/${user.id}`}>
            <Card key={user.id}>
              <CardHeader>
                <CardTitle>{user.name}</CardTitle>
                <CardDescription>{user.email}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
};

export default UsersPage;

// Loading ... => Boolean
// Error => {}
// Users => {}

/*

{
  "id" : 3,
  "name": "hassan"
}

*/
