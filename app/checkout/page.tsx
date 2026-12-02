'use client'

import { Box, Button, Container, Divider, FormControlLabel, FormHelperText, Grid, Paper, Radio, RadioGroup, TextField, Typography } from "@mui/material";
import ProductCard from "@/app/ui/product/product-card";
import { getProductsApi } from "@/app/lib/products-api";
import { useCart } from "@/app/providers/cart-provider";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";

const SHIPPING_OPTIONS = [
  { value: 'jnt', label: 'DHL', price: 'Rp 15000' },
  { value: 'tiki', label: 'FedEx', price: 'Rp 20000' },
  { value: 'jne', label: 'Free Shipping', price: '16000' },
];

export default function Home() {
  const { items } = useCart()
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

  // const handleClickRemove = (productId) => {
  //   // remove from local storage
  //   remove(productId)

  //   // remove from state
  //   let updatedProducts = products.filter((item) => item.id !== productId)
  //   setProducts(updatedProducts)
  // }

  const { register, control, handleSubmit, formState: { errors } } = useForm();

  console.log('errors', errors)

  const onSubmit = (data) => {
    console.log("Guest Checkout Data:", data);
    // Handle payment processing here
  };

  // validate expire date card
  function isValidExpiry(value) {
    const match = value.match(/^(\d{2})\/(\d{2})$/);
    if (!match) return 'Use MM/YY format';
    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    if (month < 1 || month > 12) return 'Invalid month';
    const expiryDate = new Date(year, month, 0); // last day of that month
    if (expiryDate < new Date()) return 'Card is expired';
    return true;
  }

  return (
    <>
      { isLoading && <Typography>Is Loading</Typography> }
      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
        <Grid spacing={2} container>
            <Grid size={6}>
              <Typography sx={{mb: 2}}>Checkout </Typography>

              {/* <Container maxWidth="sm" sx={{ mt: 4 }}> */}
                <Paper elevation={3} sx={{ p: 4 }}>
                  <Typography variant="h5" gutterBottom>
                    Shipping Address
                  </Typography>
                  
                    {/* Shipping Section */}
                    <Typography variant="subtitle1" gutterBottom>
                      Shipping Address
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <TextField 
                        fullWidth 
                        label="Full Name" 
                        {...register("name", { required: "Name is required" })}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                      />
                      <TextField 
                        fullWidth 
                        label="Email" 
                        type="email"
                        {...register("email", { required: "Email is required" })}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                      />
                      <TextField 
                        fullWidth 
                        label="Street Address" 
                        {...register("address", { required: "Address is required" })}
                        error={!!errors.address}
                        helperText={errors.address?.message}
                      />
                      <TextField 
                        fullWidth
                        multiline 
                        label="Street Address" 
                        {...register("address", { required: "Address is required" })}
                        error={!!errors.address}
                        helperText={errors.address?.message}
                      />
                      <TextField 
                        fullWidth 
                        label="City" 
                        {...register("city", { required: "City is required" })}
                        error={!!errors.city}
                        helperText={errors.city?.message}
                      />
                      <TextField 
                        fullWidth 
                        label="Postal Code" 
                        {...register("city", { required: "Postal Code is required" })}
                        error={!!errors.city}
                        helperText={errors.city?.message}
                      />
                      <TextField 
                        fullWidth
                        multiline 
                        label="Notes" 
                        {...register("note")}
                        error={!!errors.note}
                        helperText={errors.note?.message}
                      />
                    </Box>
                </Paper>

                <Paper elevation={3} sx={{p:4}}>
                  {/* Shipping Method — via Controller */}
                  <Typography variant="subtitle1" gutterBottom>Shipping Method</Typography>
                  <Controller
                    name="shippingMethod"
                    control={control}
                    rules={{ required: 'Please select a shipping method' }}
                    render={({ field }) => (
                      <RadioGroup value={field.value} onChange={field.onChange}>
                        {SHIPPING_OPTIONS.map((opt) => (
                          <FormControlLabel
                            key={opt.value}
                            value={opt.value}
                            control={<Radio />}
                            label={
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                                <span>{opt.label}</span>
                                <span>{opt.price}</span>
                              </Box>
                            }
                          />
                        ))}
                      </RadioGroup>
                    )}
                  />
                  {errors.shippingMethod && (
                    <Typography color="error" variant="caption" sx={{ pl: 2 }}>
                      {errors.shippingMethod?.message}
                    </Typography>
                  )}
                </Paper>
              {/* </Container> */}
              
            </Grid>
            <Grid size={6}>
              <Box>
                <Typography>Order Items</Typography>
                {
                  products.map((item, index) => (
                    <Box key={index}>
                      <ProductCard product={item}/>
                      {/* <Button variant="outlined" onClick={()=>handleClickRemove(item.id)}>Remove</Button> */}
                    </Box>
                  ))
                }
              </Box>

              <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Payment Details
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField 
                    fullWidth 
                    label="Card Number" 
                    placeholder="4242 4242 4242 4242"
                    inputProps={{ inputMode: 'numeric' }}
                    {...register("cardNumber", {
                      required: "Card number is required",
                      pattern: {
                        value: /^\d{13,19}$/,
                        message: "Must be 13–19 digits (no spaces)",
                      }
                    })}
                    error={!!errors.cardNumber}
                    helperText={errors.cardNumber?.message}
                  />
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField 
                      flex={1}
                      label="Expiry (MM/YY)"
                      placeholder="12/28"
                      inputProps={{ inputMode: 'numeric', maxLength: 5 }}
                      {...register("expiry", {
                        required: "Expiry is required",
                        validate: isValidExpiry,
                      })}
                      error={!!errors?.expiry}
                      helperText={errors.expiry?.message}
                    />
                    <TextField 
                      flex={1}
                      label="CVV" 
                      type="password"
                      inputProps={{ inputMode: 'numeric', maxLength: 4 }}
                      {...register("cvv", {
                        required: "CVV is required",
                        pattern: {
                          value: /^\d{3,4}$/,
                          message: "Must be 3 or 4 digits",
                        },
                      })}
                      error={!!errors.cvv}
                      helperText={errors.cvv?.message}
                    />
                  </Box>
                </Box>
              </Paper>


              <Button 
                type="submit" 
                variant="contained" 
                fullWidth 
                sx={{ mt: 3 }}
              >
                Pay Now
              </Button>
            </Grid>

        </Grid>
      </Box>
    </>
  );
}