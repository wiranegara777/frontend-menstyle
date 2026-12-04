'use client';

import { createContext, useContext, useEffect, useState, ReactNode, Dispatch, SetStateAction } from 'react';
import { getCustomerApi } from '@/app/lib/customers-api'
import { useSnackbar } from 'notistack';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
}

interface AuthContextType {
  customer: Customer | null;
  setCustomer: Dispatch<SetStateAction<object>>
  loading: boolean;
  fetchCustomer: () => void
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'auth_token'
const CART_KEY = 'customer_cart'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const { enqueueSnackbar } = useSnackbar()

  const fetchCustomer = async () => {
    try {
      const res = await getCustomerApi();
      console.log('res', res.status)
      if (res.ok) {
        const data = await res.json();
        setCustomer(data);
      } else {
        console.log('error', res.status)
      }
    } catch {
      console.log('error', 'something went wrong')
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomer();
  }, []);

  const logout = () => {
    setCustomer(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CART_KEY)
    enqueueSnackbar('Logout success', {
      variant: 'success'
    })
    // set local storage nu
    // optionally call fetch('/api/auth/logout', { method: 'POST' })
  };

  return (
    <AuthContext.Provider value={{ customer, setCustomer, fetchCustomer, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}   