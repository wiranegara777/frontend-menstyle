'use client'

import { Add, DeleteOutlined, Remove } from "@mui/icons-material";
import { Box, Card, CardContent, Chip, Grid, IconButton, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";
import { updateCartItemQuantityApi } from "@/app/lib/cart-items-api"
import { useCart } from "@/app/providers/cart-provider";

export default function CartItemCard({ 
  item, 
  onClickRemove 
}) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const { updateQty } = useCart()

  const product = item?.product

  const formatRupiah = (price='') => {
    const number = parseInt(price.replace(/[^0-9.]/g, ''), 10);
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(number);
  }

  const [qty, setQty] = useState(item.quantity)

  // using Debounce so when user click add/decrease quickly,
  // it would only trigger single API Call at the last click
  useEffect(() => {
    const t = setTimeout(()=>{
      if (qty != item.quantity) {
        updateQty(product?.id, qty)
      }
    }, 500) // 500ms debounce 

    return () => clearTimeout(t)
  }, [qty]);

  // Input Component that handle Quantity update, add or decrease
  const QuantityStepper = ({ 
    value, 
    onChange, 
    min = 1, 
    max = 99
  }) => {
    const handleDecrement = () => {
      if (value > min) onChange(value - 1);
    };

    const handleIncrement = () => {
      if (value < max) onChange(value + 1);
    };

    return (
      <Stack 
        direction="row" 
        spacing={1} 
        sx={{ alignItems: 'center'}}
      >
        <IconButton
          size="small"
          onClick={handleDecrement}
          disabled={value <= min}
          aria-label="Decrease quantity"
        >
          <Remove />
        </IconButton>

        <Typography 
          variant="body1" 
          sx={{ 
            minWidth: isMobile ? '1rem' : '1.5em', 
            textAlign: 'center' 
          }}
        >
          {value}
        </Typography>

        <IconButton
          size="small"
          onClick={handleIncrement}
          disabled={value >= max}
          aria-label="Increase quantity"
        >
          <Add />
        </IconButton>
      </Stack>
    )
  }

  return (
    <Card>
      <CardContent sx={{ display: 'flex' }}>
        <Box sx={{ mx: 3 }}>
          <Image
            src={product?.thumbnail_url}
            alt="product picture"
            width={isMobile ? 75 : 120}
            height={isMobile ? 75 : 120}
            style={{ 
              objectFit: 'contain', 
              objectPosition: 'center' 
            }}
          />
        </Box>
        
        <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            flexGrow: 1 
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            justifyContent: "space-between" 
            }}
          >
            <Box>
              <Typography sx={{
                fontSize: isMobile ? '1rem' : '1.2rem',
                textTransform: 'uppercase',
                fontWeight: 'bold'
              }}
              >
                {product?.brand?.name}
              </Typography>
              <Typography sx={{
                  fontSize: isMobile ? '0.8rem' : '1rem'
                }}
              >
                {product?.name}
              </Typography>
            </Box>

            <IconButton 
              color="error" 
              onClick={()=>onClickRemove(item?.product_id)}
            >
              <DeleteOutlined />
            </IconButton>
          </Box>

          <Chip 
            variant="outlined"
            sx={{ my:1, alignSelf:"flex-start" }} 
            label={product.size} 
            color="primary"
          /> 
          
          <Box sx={{
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: "space-between"
            }}
          >
            <QuantityStepper value={qty} onChange={setQty}/>
            <Typography 
                color="primary"
                sx={{ 
                  fontSize: isMobile ? '1rem' : '1.5rem', 
                  fontWeight: 'bold' 
                }}
              >
                { formatRupiah(product?.price) }
              </Typography>
          </Box>
        </Box>
        
      </CardContent>
    </Card>
  )
}