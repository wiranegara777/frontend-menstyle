
import { fetchUrlParamsBuilder } from '@/app/util/api-util'

const TOKEN_KEY = 'auth_token'

export const createCustomersApi = async (params={}) => {
    // construct the url with params
    const url = fetchUrlParamsBuilder('/api/v1/customers', {})

    const res = await fetch(url,{
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });
    
    return res;   
}


export const getCustomerApi = async () => {
    // construct the url with params
    const url = fetchUrlParamsBuilder('/api/v1/customers', {})

    const authToken = localStorage.getItem(TOKEN_KEY)

    const res = await fetch(url,{
      headers: { 'Authorization': `Bearer ${authToken}` },
      cache: 'no-store'
    });
    
    return res;   
}

export const loginApi = async (params) => {
    // construct the url with params
    const url = fetchUrlParamsBuilder('/api/v1/customers/login', {})

    const res = await fetch(url, { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });
    
    return res   
}