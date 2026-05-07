import React, { useEffect, useState } from 'react';
import FirstComponent from './pages/FirstComponent';
import SecondComponent from './pages/SecondComponent';
import { useDispatch, useSelector } from 'react-redux';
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
import { decrease, increase, incrementByValue, reset } from './store/redux/counterSlice';

// Pure Function: Same Input => Same Output
// function add(a, b) {
//   return a + b;
// }

// Side Effect:
// let count = 0;

// function increment() {
//   count++;
// }

const App = () => {
  // useEffect( () => {}, []) =>
  // 4 States/Forms

  // 1st State/Form => Run Once when the component appears/mount and never again
  // Empty Dependency Array + Logic inside body of callback + without return in callback
  useEffect(() => {
    console.log('This Runs Once (on Mount)');
  }, []);

  // 2nd State/Form => Run every time Component re-render due to changes in dependency array
  // Dependency Array [Dependencies] + Logic inside body of callback + without return in callback
  // const [count, setCount] = useState(0);
  // useEffect(() => {
  //   console.log('This every time Component re-render due to changes in count');
  // }, [count]);

  // 3rd State/Form => Run Once before the component removed from DOM
  // useEffect(() => {
  //   return () => {
  //     console.log('This Runs Once (on removal)');
  //   };
  // }, []);

  const dispatch = useDispatch();

  const count = useSelector((state) => state.counter.value);

  return (
    <>
      {/* Home Page */}
      {/* <Button onClick={() => setCount((prev) => prev + 1)}>Count: {count}</Button> */}
      {/* <br /> */}
      {/* <hr /> */}
      {/* <br /> */}
      <h1>Zustand</h1>
      <FirstComponent />
      <SecondComponent /> <br />
      <hr />
      <br />
      <h1>Redux Toolkit (RTK)</h1>
      <Card className='mx-auto w-full max-w-sm mb-5'>
        <CardHeader>
          <CardTitle>First Component</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Count: {count}</p>
        </CardContent>
        <CardFooter>
          <Button onClick={() => dispatch(increase())}>Increase</Button>
          <Button variant='outline' className='ms-2' onClick={() => dispatch(decrease())}>
            Decrease
          </Button>
          <Button className='ms-2' onClick={() => dispatch(reset())}>
            Reset
          </Button>
          <Button
            className='ms-2'
            variant='outline'
            onClick={() => dispatch(incrementByValue(10))}>
            Increase By Ten
          </Button>
        </CardFooter>
      </Card>
    </>
  );
};

export default App;

// React Router v7: 3 Modes => (Data Mode)
// Terminal: npm i react-router

// Side Effects:
// 1. API Calls/Network request
// 2. Event Listeners
// 3. Timers
// 4. Local Storage Sync
// 5. Console APIs
// 6. Browser APIs

// Context API => Built-in
// 1. CreateContext
// 2. Create Provider
// 3. Wrap entire Application with the Provider
// 4. Consume State with a special hook

// Redux Toolkit (RTK) => Immer => Terminal: npm i @reduxjs/toolkit react-redux
// 1. Create a redux Store
//import { configureStore } from '@reduxjs/toolkit';
// export const store = configureStore({ reducer: {} });

// 2. Provide the Redux Store to Entire Application
//  <Provider store={store}> {/* Wrap Application with Provider */}
//   <ThemeProvider> {/* Wrap Application with Provider */}
//     <RouterProvider router={router} />
//   </ThemeProvider>
//  </Provider>

// 3. Create a Redux Slice (Logical Grouping)
// 4. Add Slice Reducers into store
// 5. Use Redux State and Actions in React Component
// useDispatch(), useSelector()
