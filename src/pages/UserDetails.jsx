import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { instance } from './AxiosInstance';

const UserDetails = () => {
  const { id } = useParams();

  const [user, setUser] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        // const response = await fetch('https://api.escuelajs.co/api/v1/users');
        // const data = await response.json();
        setIsLoading(true);
        // const response = await axios.get(`https://api.escuelajs.co/api/v1/users/${id}`);
        // DRY: Don't Repeat Yourself ❌
        const response = await instance.get(`${id}`);

        console.log(response);
        console.log(response.data);

        setUser(response.data);
      } catch (error) {
        console.log(error);
        setError(error);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [id]);
  return (
    <>
      <div>{isLoading && <p>Loading ....</p>}</div>
      <div>{error && <p>{error}</p>}</div>
      <Card>
        <CardHeader>
          <CardTitle>{user.name}</CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </CardHeader>
      </Card>
    </>
  );
};

export default UserDetails;


