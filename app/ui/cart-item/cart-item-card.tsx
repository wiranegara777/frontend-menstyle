'use client'

import { Add, DeleteOutlined, Remove } from "@mui/icons-material";
import { Box, Card, CardContent, Chip, IconButton, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";


export default function CartItemCard({ item, onClickRemove }) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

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

  useEffect(() => {
    const t = setTimeout(()=>{
      // if (qty != )
      //getProducts()
      console.log('add/decrease quantity')
    }, 400) // 400ms Debounce

    return () => clearTimeout(t)
  }, [qty]);

  const QuantityStepper = ({ value, onChange, min = 1, max = 99 }) => {
    const handleDecrement = () => {
      if (value > min) onChange(value - 1);
    };

    const handleIncrement = () => {
      if (value < max) onChange(value + 1);
    };

    return (
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center'}}>
        <IconButton
          size="small"
          onClick={handleDecrement}
          disabled={value <= min}
          aria-label="Decrease quantity"
        >
          <Remove />
        </IconButton>

        <Typography variant="body1" sx={{ minWidth: '1.5em', textAlign: 'center' }}>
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
            width={isMobile ? 75 : 150}
            height={isMobile ? 100 : 200}
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
        </Box>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 ,alignItems: 'flex-start' }}>
          <Typography sx={{
              fontSize: '1.2rem',
              textTransform: 'uppercase',
              fontWeight: 'bold'
            }}
          >
            {product?.brand?.name}
          </Typography>
          <Typography sx={{
              fontSize: '1rem'
            }}
          >
            {product?.name}
          </Typography>

          <Chip 
            variant="outlined"
            sx={{ my:1 }} 
            label={product.size} 
            color="primary"
          /> 
          
          <Box sx={{ flexGrow: 1 }}>
            <QuantityStepper value={qty} onChange={setQty}/>
          </Box>
          
          <Typography 
            color="primary"
            sx={{ 
              fontSize: '1.5rem', 
              fontWeight: 'bold' 
            }}
          >
            { formatRupiah(product?.price) }
          </Typography>
        </Box>
        <Box>
          <IconButton color="error" onClick={()=>onClickRemove(item?.product_id)}>
            <DeleteOutlined />
          </IconButton>
        </Box>
        
      </CardContent>
    </Card>
  )
}