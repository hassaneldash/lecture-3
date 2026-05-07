import React from 'react';
import { Link, useSearchParams } from 'react-router';
import { Button } from '@/components/ui/button';

const QueryParameters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  return (
    <>
      <p>Query Parameter q Value: {searchParams.get('q')}</p>
      <p>Query Parameter search Value: {searchParams.get('search')}</p>
      <Button onClick={() => setSearchParams({ q: 16, search: 'Ahmed' })}>
        Change Query Parameters
      </Button>

      {/* <a href='login'>Login</a> */}
      {/* <Link to='login'>Login</Link> ❌ */}
      <Link to='/login'>Login</Link>
    </>
  );
};

export default QueryParameters;
