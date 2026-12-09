
import { fetchUrlParamsBuilder } from '@/app/util/api-util'

const TOKEN_KEY = 'auth_token'

export const createCustomerOrderApi = async (params={}) => {
  // construct the url with params
  const url = fetchUrlParamsBuilder('/api/v1/customers/orders', {})
  const authToken = localStorage.getItem(TOKEN_KEY)

  const res = await fetch(url,{
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}` 
    },
    body: JSON.stringify(params)
  });
  
  return res;   
}

export const getCustomerOrderShowApi = async (id) => {
  // construct the url with params
  const url = fetchUrlParamsBuilder('/api/v1/customers/orders', {})

  const authToken = localStorage.getItem(TOKEN_KEY)

  const res = await fetch(`${url}/${id}`,{
    headers: { 
      'Authorization': `Bearer ${authToken}` 
    }
  });
  
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res;   
}