'use client'

import { Box, Button, Card, CardContent, Chip, Divider, Grid, IconButton, Skeleton, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useCart } from "@/app/providers/cart-provider";
import { Suspense } from "react";
import { useRouter } from "next/navigation"
import CartItemCard from "@/app/ui/cart-item/cart-item-card";

export default function CartPage() {
  return (
    <>
      <Suspense fallback={<Skeleton />}>
        <CartView />
      </Suspense>
    </>
  )
}

const CartView = () => {
  const router = useRouter()
  const { cartItems, total, removeCartItem } = useCart()
 
  const handleClickRemove = (productId) => {
    // remove from local storage
    removeCartItem(productId)
  }

  const handleCheckout = () => {
    router.push('/checkout')
  }

  const formatRupiah = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price)
  }

  const subTotal = (item) => {
    const price = item?.product?.price
    const subTotal = price * item.quantity

    return formatRupiah(subTotal)
  }

  return (
    <>
      <Grid container>
        <Grid size={{ xs: 12, md: 8 }} sx={{pr:2}}>
          <Typography sx={{m: 2}}>Cart Items </Typography>
         
          <Grid spacing={2} container>
            {
              cartItems.map((item, index) => (
                <Grid key={index} size={12}>
                  <CartItemCard 
                    onClickRemove={handleClickRemove}
                    item={item}
                  />
                </Grid>
              ))
            }
          </Grid>
          
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography sx={{ my:2 }}> Cart Sub Total </Typography>
          <Card>
            <CardContent>
              <Grid container spacing={1}>
                <Grid size={8}>
                  <Typography sx={{fontWeight: 'bold'}}>Product</Typography>
                </Grid>
                <Grid size={1}>
                  <Typography sx={{fontWeight: 'bold'}}>Qty</Typography>
                </Grid>
                <Grid size={3}> 
                  <Typography sx={{ fontWeight: 'bold', textAlign: 'end'}}>Sub Total</Typography>
                </Grid>
              </Grid>
              <Divider sx={{my:1}} />

               {
                  cartItems.map((item, index) => (
                    <Box key={index}>
                      <Grid container spacing={1}>
                        <Grid size={8}>
                          <Typography>{ item?.product?.name }</Typography>
                        </Grid>
                        <Grid size={1}>
                          <Typography>{ item.quantity }</Typography>
                        </Grid> 
                        <Grid size={3}> 
                          <Typography sx={{textAlign: 'end'}}>{ subTotal(item) }</Typography>
                        </Grid>
                      </Grid>
                      <Divider sx={{my:1}} />
                    </Box>
                  ))
                }

                <Grid sx={{mt:2}} container spacing={1}>
                  <Grid size={8}>
                    <Typography sx={{ fontSize: '1.2rem', fontWeight: 'bold'}}>Total</Typography>
                  </Grid>
                  <Grid size={4}> 
                    <Typography sx={{ fontSize: '1.2rem', textAlign: 'end' }}>{ formatRupiah(total) }</Typography>
                  </Grid>
                </Grid>
            </CardContent>
          </Card>
          <Button 
            sx={{ mt:2 }}
            variant="contained" 
            onClick={handleCheckout}
            size="large"
            fullWidth
          >
            Checkout
          </Button>
        </Grid>
      </Grid>
    </>
  );
}