'use client'

import { Box, Button, Grid, Typography } from "@mui/material";
import ProductCard from "@/app/ui/product/product-card";
import { getProductsApi } from "@/app/lib/products-api";
import { useCart } from "@/app/providers/cart-provider";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  const { items, remove } = useCart()
  const productIds = useMemo(
    () => items.map((i) => i.productId
  ), [items])

  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const getProducts = async () => {
      try {
        const response = await getProductsApi({ ids: productIds })
        setProducts(response.data);
      } catch (err) {
        console.error(err);
        alert(err)
      } finally {
        setIsLoading(false);
      }
  }

  useEffect(()=>{
    if (productIds.length !== 0) {
      setIsLoading(true)
      getProducts()
    }
  },[productIds])

  const handleClickRemove = (productId) => {
    // remove from local storage
    remove(productId)

    // remove from state
    let updatedProducts = products.filter((item) => item.id !== productId)
    setProducts(updatedProducts)
  }

  const handleCheckout = () => {
    router.push('/checkout')
  }

  return (
    <>
      { isLoading && <Typography>Is Loading</Typography> }
      <Grid container>
        <Grid size={6}>
          <Typography sx={{mb: 2}}>Cart </Typography>
          <Box>
            {
              products.map((item, index) => (
                <Box key={index}>
                  <ProductCard product={item}/>
                  <Button variant="outlined" onClick={()=>handleClickRemove(item.id)}>Remove</Button>
                </Box>
              ))
            }
          </Box>
          
        </Grid>
        <Grid size={6}>
          Cart Total Calculation
        </Grid>
        <Button onClick={handleCheckout}>Checkout</Button>
      </Grid>
    </>
  );
}