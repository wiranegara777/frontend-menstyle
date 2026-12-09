'use client'

import { Backdrop, Box, Button, Card, CardContent, Chip, CircularProgress, Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getCustomerOrderShowApi } from "../../lib/customer-orders-api";
import Image from "next/image";

export default function ThankyouPage ({ params }) {
  const { id } = useParams()
  const router = useRouter()

  const [order, setOrder] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  const getOrderSingle = async (orderId) => {
    try {
      const response = await getCustomerOrderShowApi(orderId)
      const data = await response.json()
      setOrder(data)
    } catch (err) {
      console.error(err);
      alert(err)
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(()=>{
    setIsLoading(true)
    getOrderSingle(id)
    
  },[id])

  const formatRupiah = (price='') => {
    const number = parseInt(price.replace(/[^0-9.]/g, ''), 10);
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(number);
  }

  const handleClickButton = () => {
    router.push('/')
  }

  if (isLoading) return (
    <Backdrop
      sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1}) }
      open={true}
    >
      <Typography>Please Wait.. </Typography>
      <CircularProgress color="inherit" />
    </Backdrop>
  )
 
  return (
    <>
      <Container maxWidth="md" sx={{ py: 3 }}>
        <Card>
          <CardContent>
            <Box sx={{textAlign: 'center'}}>
              
              { 
                order?.payment_method === 'qris' && (
                  <>
                    <Typography sx={{ fontSize: '2rem' }}>Thankyou for Shopping with us!</Typography>
                    <Typography>you are one step left to finalize the order</Typography>
                    <Typography 
                      sx={{ 
                        mt: 2, 
                        fontSize: '1.3rem',
                        fontWeight: 'bold' 
                      }}
                    >
                      Please Scan the QR code below to pay your order
                    </Typography>
                    <Image
                      src="/thankyou/qris.svg"
                      alt="QRIS Payment"
                      width={300}
                      height={300}
                      style={{ objectFit: 'contain', objectPosition: 'center' }}
                    />
                  </>
                )
              }
              
              
              { 
                order?.payment_method === 'bca_va' && (
                <>
                  <Typography sx={{ fontSize: '2rem' }}>Thankyou for Shopping with us!</Typography>
                  <Typography>you are one step left to finalize the order</Typography>
                  <Typography sx={{ mt: 2 }}>Please Transfer the total amount to this BCA Virtual Account</Typography>
                  <Typography sx={{fontWeight: 'bold', fontSize: '2rem'}}>VA: 2007122234441</Typography>
                </>
                )
              }

              {
                order?.payment_method === 'credit_card' && (
                  <>
                    <Typography sx={{ fontSize: '2rem' }}>Thankyou for Shopping with us!</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                      <svg width="120" height="120" viewBox="0 0 120 120">
                        {/* Circle background */}
                        <circle cx="60" cy="60" r="55" fill="#E8F5E9" />
                        {/* Checkmark */}
                        <polyline
                          points="35,62 52,78 85,42"
                          fill="none"
                          stroke="#4CAF50"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Box>
                  </>
                )
              }

              <Typography sx={{mt:2}}>Order Total</Typography>
              <Typography sx={{fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: 2}}>{formatRupiah(order.total)}</Typography>

              <Button 
                onClick={ handleClickButton }
                variant="contained" 
                sx={{ alignSelf: 'center', mt: 2 }}
              >
                Continue Shopping
              </Button>
            </Box>

          </CardContent>
        </Card>

      </Container>
    </>
  );
}