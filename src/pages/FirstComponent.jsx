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

const FirstComponent = () => {
  // Consume Data from zustand Store
  const count = useStore((state) => state.count);
  const reset = useStore((state) => state.reset);
  const increment = useStore((state) => state.increment);
  const decrement = useStore((state) => state.decrement);
  const increaseByTen = useStore((state) => state.increaseByTen);
  return (
    <>
      <Card className='mx-auto w-full max-w-sm mb-5'>
        <CardHeader>
          <CardTitle>First Component</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Count: {count}</p>
        </CardContent>
        <CardFooter>
          <Button onClick={increment}>Increase</Button>
          <Button variant='outline' className='ms-2' onClick={decrement}>
            Decrease
          </Button>
          <Button className='ms-2' onClick={reset}>
            Reset
          </Button>
          <Button className='ms-2' variant='outline' onClick={increaseByTen}>
            Increase By Ten
          </Button>
        </CardFooter>
      </Card>
    </>
  );
};

export default FirstComponent;
