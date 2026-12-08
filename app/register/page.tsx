'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import {
  Container, Paper, Typography, TextField, Button
} from '@mui/material';
import { createCustomersApi } from '@/app/lib/customers-api'
import { useSnackbar } from 'notistack';
import Link from 'next/link';

const formIntialValues = {
  name: '',
  email: '', 
  password: '',
  phone: ''
}

export default function RegisterPage() {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar()

  const { 
    register, 
    setError, 
    getValues, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm({ initialValues: formIntialValues });

  const onSubmit = async (data) => {
    try {
      const res = await createCustomersApi(data)
      if (res.status === 201) {
        enqueueSnackbar('Success Creating Account', {
          variant: 'success'
        })

        router.push('/login');
      // validation error from backend
      } else if (res.status === 422) {
        const apiErrors = await res.json()

        // set each key-value errors to the respective field
        Object.entries(apiErrors.message).forEach(([field, messages]) => {
          setError(field, { type: "server", message: messages[0] });
        });

        enqueueSnackbar('Validation Error, check the input value', {
          variant: 'error'
        })
      }
    } catch {
      enqueueSnackbar('Something went wrong', {
        variant: 'error'
      })
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 10 }}>
        <Typography variant="h5" gutterBottom>Menstyle Register Account</Typography>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            fullWidth
            label="Name"
            margin="normal"
            error={!!errors.name}
            helperText={errors.name?.message}
            {...register('name', { required: 'Name is required' })}
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            error={!!errors.email}
            helperText={errors.email?.message}
            {...register('email', { 
              required: 'Email is required', 
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } }
            )}
          />
          <TextField
            fullWidth
            label="Phone"
            type="number"
            margin="normal"
            error={!!errors.phone}
            helperText={errors.phone?.message}
            {...register('phone', { 
              required: 'Phone is required',
              pattern: { value: /^0\d{11,12}$/, message: 'Invalid Phone, Start with 08xx' } 
            })}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            error={!!errors.password}
            helperText={errors.password?.message}
            {...register('password', { 
              required: 'Password is required', 
              minLength: { value: 8, message: 'Min 8 characters' } 
            })}
          />
          <TextField
            fullWidth
            label="Confirm Password"
            type="password"
            margin="normal"
            error={!!errors.password_confirmation}
            helperText={errors.password_confirmation?.message}
            {...register('password_confirmation', {
              required: 'Please confirm your password',
              validate: (v) => v === getValues('password') || 'Passwords do not match',
            })}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 3 }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating account…' : 'Create Account'}
          </Button>
        </form>

        <Typography sx={{mt: 2}}>
          Already have an account? 
          <Link href="/login" passHref>
            <Typography sx={{ml: 1, fontWeight: 'bold'}} component="span">
              Login
            </Typography>
          </Link>
        </Typography>
      </Paper>
    </Container>
  );
}