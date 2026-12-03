
import { fetchUrlParamsBuilder } from '@/app/util/api-util'

const TOKEN_KEY = 'auth_token'

export const createCartItemApi = async (params) => {
    // construct the url with params
    const url = fetchUrlParamsBuilder('/api/v1/cart_items', {})

    const authToken = localStorage.getItem(TOKEN_KEY)

    const res = await fetch(url,{
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify(params)
    });
    
    return res;   
}


export const getCartItemsApi = async () => {
    // construct the url with params
    const url = fetchUrlParamsBuilder('/api/v1/cart_items', {})

    const authToken = localStorage.getItem(TOKEN_KEY)

    const res = await fetch(url,{
      headers: { 'Authorization': `Bearer ${authToken}` },
      cache: 'no-store'
    });
    
    return res;   
}

export const updateCartItemQuantityApi = async (params, id) => {
    // construct the url with params
    const url = fetchUrlParamsBuilder(`/api/v1/cart_items/${id}`, {})
    const authToken = localStorage.getItem(TOKEN_KEY)

    const res = await fetch(url, { 
      method: 'PATCH',
      headers: { 
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify(params)
    });
    
    return res   
}

export const deleteCartItemApi = async (id) => {
    // construct the url with params
    const url = fetchUrlParamsBuilder(`/api/v1/cart_items/${id}`, {})

    const authToken = localStorage.getItem(TOKEN_KEY)

    const res = await fetch(url, { 
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    
    return res   
}


