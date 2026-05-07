import axios from 'axios';
import React from 'react';
import { useLoaderData } from 'react-router';

export async function loader() {
  const api = axios.create({
    baseURL:
      'https://api.themoviedb.org/3/account/23098305/rated/tv?language=en-US&page=1&sort_by=created_at.asc',
  });

  api.interceptors.request.use((config) => {
    const token =
      'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0YTM3ODU3NGI5ZTc3MDZiMjRiY2QwNWQ5MDY0YjMyNCIsIm5iZiI6MTc3ODA2NDQyOS4wNTksInN1YiI6IjY5ZmIxYzJkYTI3MjQxOTkzOTM2N2YwMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.cX71uOJUZ3WJje9V7-M4hnY8vA1WBfQ90cVBCE9xxxs';
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
    return config;
  });

  return api.data;
}

export function ErrorBoundary() {
  return <div>Couldn't load Dashboard data!</div>;
}

export const Component = () => {
  const response = useLoaderData();
  const tv = response.results;

  return (
    <>
      <div>
        <ul>
          {tv.map((one) => (
            <li>{one.name}</li>
          ))}
        </ul>
      </div>
    </>
  );
};
