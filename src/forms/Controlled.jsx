import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import * as z from 'zod';

const formSchema = z
  .object({
    email: z.email('Invalid Email Address'),
    username: z
      .string()
      .min(3, 'Must be at least 3 characters long')
      .max(10, 'Must be at most 10 characters long')
      .regex(/^[A-Za-z1-9]+$/, 'Only Alphanumeric characters allowed'),
    password: z.string().min(1, 'Password is Required'),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Passwords don't match",
    path: ['confirm'],
  });

const Controlled = () => {
  const [form, setForm] = useState({
    email: '',
    username: '',
    password: '',
    confirm: '',
  });

  // State to hold validation errors
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate the form data
    const result = formSchema.safeParse(form);

    if (!result.success) {
      const tree = z.treeifyError(result.error);
      setErrors(tree);
      return;
    }

    // Clear errors on successful validation
    setErrors({});

    console.log('Valid Form Data: ', result.data);
  };

  return (
    <div className='w-full max-w-md'>
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Payment Method</FieldLegend>
            <FieldDescription>All transactions are secure and encrypted</FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor='checkout-7j9-card-name-43j'>Email</FieldLabel>
                <Input
                  id='checkout-7j9-card-name-43j'
                  placeholder='Evil Rabbit'
                  required
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <FieldError>{errors.email[0]}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor='checkout-7j9-card-name-43j'>Username</FieldLabel>
                <Input
                  id='checkout-7j9-card-name-43j'
                  placeholder='Evil Rabbit'
                  required
                  name='username'
                  value={form.username}
                  onChange={handleChange}
                />
                {errors.username && <FieldError>{errors.username[0]}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor='checkout-7j9-card-name-43j'>Password</FieldLabel>
                <Input
                  id='checkout-7j9-card-name-43j'
                  placeholder='Evil Rabbit'
                  required
                  name='password'
                  value={form.password}
                  onChange={handleChange}
                />
                {errors.password && <FieldError>{errors.password[0]}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor='checkout-7j9-card-name-43j'>
                  Confirm Password
                </FieldLabel>
                <Input
                  id='checkout-7j9-card-name-43j'
                  placeholder='Evil Rabbit'
                  required
                  name='confirm'
                  value={form.confirm}
                  onChange={handleChange}
                />
                {errors.confirm && <FieldError>{errors.confirm[0]}</FieldError>}
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />

          <Field orientation='horizontal'>
            <Button type='submit'>Submit</Button>
            <Button variant='outline' type='button'>
              Cancel
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
};

export default Controlled;
