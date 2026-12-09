'use client'

import { Backdrop, Box, Button, CircularProgress, Grid, Paper, Skeleton, TextField, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useCart } from "@/app/providers/cart-provider";
import { Suspense, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import OrderSummaryTotal from '@/app/ui/checkout/order-summary-total'
import PaymentMethodInputField from "../ui/checkout/payment-method-input-field";
import { PAYMENT_OPTIONS, SHIPPING_OPTIONS } from "../constant/checkout-constant";
import ShipmentMethodInputField from "../ui/checkout/shipment-method-input-field";
import ShippingAddressInputField from "../ui/checkout/shipping-address-input-field";
import CreditCardInputField from "../ui/checkout/credit-card-input-field";
import { useAuth } from "../providers/auth-provider";
import { createCustomerOrderApi } from "@/app/lib/customer-orders-api"
import { useSnackbar } from "notistack";
import { useRouter } from "next/navigation";

const SELECTED_ITEM_KEY = 'selectedCheckoutItems'

export default function CheckoutPage() {
  return (
    <>
      <Suspense fallback={<Skeleton />}>
        <CheckoutView />
      </Suspense>
    </>
  )
}

const CheckoutView = () => {
  const { customer } = useAuth()
  const { enqueueSnackbar } = useSnackbar()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { clear } = useCart()

  const [selectedItems, setSelectedItems] = useState([])
  
   const { register, control, handleSubmit, watch, formState: { errors } } = useForm({
    values: {
      shipment_recepient_name: customer?.name,
      shipment_recepient_phone: customer?.phone,
      shipment_street_address: '',
      shipment_city: '',
      shipment_postal_code: '',
      shipment_note: '',
      shipment_method: 'jnt',
      payment_method: 'bca_va',
      payment_method_fee: 0,
      payment_method_response: ''
    }
  });

  const calculateCartTotal = (items) => {
    return items.reduce((total, item) => total + item?.product?.price * item.quantity, 0)
  }

  const shipmentMethodCost = () => {
    const selectedShipmentMethod = SHIPPING_OPTIONS.find((item) => watch('shipment_method') === item.value)

    return selectedShipmentMethod?.price
  }

  const paymentMethodCost = () => {
    const selectedPaymentMethod = PAYMENT_OPTIONS.find((item) => watch('payment_method') === item.value)

    return selectedPaymentMethod?.price
  }

  // total calculation
  const shipmentDiscount = -10_000
  const shipmentCost = shipmentMethodCost()
  const paymentCost = paymentMethodCost()
  const itemSubTotal = calculateCartTotal(selectedItems)
  const total = itemSubTotal + shipmentCost + shipmentDiscount + paymentCost

  // fetch selected Cart Items for checkout
  useEffect(() => {
    const data = localStorage.getItem(SELECTED_ITEM_KEY)
    if (data) {
      const items = JSON.parse(data)
      setSelectedItems(items)
    } else {
      alert('Error, Please checkout from cart page')
    }
  }, []);

  const subTotal = (item) => {
    const price = item?.product?.price
    const subTotal = price * item.quantity

    return subTotal
  }

  const onSubmit = async (data) => {
    setIsLoading(true)
    // build order create params
    const params = {
      ...data,
      item_sub_total: itemSubTotal,
      shipment_method_fee: shipmentCost,
      payment_method_fee: paymentCost,
      shipment_discount: shipmentDiscount,
      total: total
    }
    params["items_attributes"] = selectedItems.map(item => ({ 
      product_id: item.product_id,
      quantity: item.quantity,
      price: Number(item.product.price),
      sub_total: subTotal(item)
    }))

    if (data.payment_method === 'credit_card') {
      params["payment_method_response"] = JSON.stringify({
        number: data.card_number,
        expiry: data.card_expiry,
        cvv: data.card_cvv
      })
    }

    try {
      const res = await createCustomerOrderApi(params)

      if (res.status === 201) {
        const order = await res.json()
        localStorage.removeItem(SELECTED_ITEM_KEY)
        clear()
        enqueueSnackbar('Success Creating Order', { variant: 'success' })
        router.push(`/thankyou/${order?.id}`)
      // validation error from backend
      } else if (res.status === 422) {
        const apiErrors = await res.json()

        enqueueSnackbar(`Validation Error, ${JSON.stringify(apiErrors)}`, {
          variant: 'error'
        })
      } else {
        enqueueSnackbar("Something went wrong", {
          variant: 'error'
        })
      }
    } catch(err) {
      enqueueSnackbar("Something went wrong", {
        variant: 'error'
      })
    } finally {
      setIsLoading(false)
    }
  }
  
  const isCreditCard = watch('payment_method') === 'credit_card'

  return (
    <Box 
      component="form" 
      onSubmit={handleSubmit(onSubmit)} 
      sx={{ mx: isMobile ? 1 : 12, mt: 2, mb: 6 }}
    >
      <Backdrop
        sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1}) }
        open={isLoading}
      >
        <Typography>Please Wait, we are creating your order.</Typography>
        <CircularProgress color="inherit" />
      </Backdrop>

      <Typography 
        variant="h5" 
        sx={{ 
          letterSpacing: 2, 
          fontWeight: 'bold', 
          textTransform: 'uppercase', 
          mb: 2}}
        >
          Checkout 
      </Typography>

      <Grid spacing={4} container>
        <Grid size={ isMobile ? 12 : 7 }>
          {/* Shipping Address */}
          <ShippingAddressInputField control={control} />
        </Grid>

        <Grid sx={{ pr: isMobile ? 1 : 4 }} size={ isMobile ? 12 : 5}>
          {/* Order Summary Component */}
          <OrderSummaryTotal 
            items={selectedItems} 
            shipmentMethodCost={shipmentCost}
            shipmentDiscount={ shipmentDiscount }
            paymentMethodCost={ paymentCost }
            total={total}
          />
          
          {/* Shipment method */}
          <ShipmentMethodInputField 
            control={control}
            formErrors={errors}
          />

          {/* Payment method */}
          <PaymentMethodInputField 
            control={control} 
            formErrors={errors} 
          />

          {/* Display Credit Card Form if payement method credit card is selected */}
          {
            isCreditCard && (
              <CreditCardInputField 
                register={register}
                formErrors={errors}
              />
            ) 
          }

          <Button 
            size="large"
            type="submit" 
            disabled={isLoading}
            variant="contained" 
            fullWidth 
          >
            Pay Now
          </Button>

        </Grid>
      </Grid>
    </Box>
  );
}