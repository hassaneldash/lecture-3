import { useStore } from '@/store/zustand/useStore';
import React from 'react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const SecondComponent = () => {
  const count = useStore((state) => state.count);
  return (
    <>
      <Card className='mx-auto w-full max-w-sm mb-5'>
        <CardHeader>
          <CardTitle>Second+ Component</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Count: {count}</p>
        </CardContent>
      </Card>
    </>
  );
};

export default SecondComponent;
