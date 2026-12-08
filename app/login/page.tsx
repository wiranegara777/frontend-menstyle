'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import {
  Container, Paper, Typography, TextField, Button
} from '@mui/material';
import { loginApi } from '@/app/lib/customers-api'
import { useSnackbar } from 'notistack';
import { useAuth } from '../providers/auth-provider';
import Link from 'next/link';

const TOKEN_KEY = 'auth_token'

export default function LoginPage() {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar()
  const { setCustomer } = useAuth()

  const { register, setError, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    initialValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data) => {
    try {
      const res = await loginApi(data)
      if (res.status === 200) {
        const data = await res.json()
        localStorage.setItem(TOKEN_KEY, data.token)
        setCustomer(data.customer)
        console.log('dataaa', data)
        enqueueSnackbar('Login success', {
          variant: 'success'
        })

        router.push('/');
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
        <Typography variant="h5" gutterBottom>Menstyle Login Account</Typography>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            error={!!errors.email}
            helperText={errors.email?.message}
            {...register('email', { 
              required: 'Email is required', 
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } 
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

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 3 }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging…' : 'Login'}
          </Button>
        </form>

        <Typography sx={{mt: 2}}>
          Doesnt have any account yet? 
          <Link href="/register" passHref>
            <Typography sx={{ml: 1, fontWeight: 'bold'}} component="span">
              Register
            </Typography>
          </Link>
        </Typography>
      </Paper>
    </Container>
  );
}