'use client'

import { Card, CardActionArea, CardContent, CardMedia, Divider, Typography, useMediaQuery, useTheme } from "@mui/material"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function ProductCard({product}) {
  const router = useRouter()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  const handleClick = () => {
    router.push(`/products/${product?.id}`)
  }

  const formatRupiah = (price='') => {
    const number = parseInt(price.replace(/[^0-9.]/g, ''), 10);
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(number);
  }

  const truncateText = (text='') => {
    if (text.length <= 30) return text
    return text.substring(0, 28) + '...'
  }

  return (
    <Card 
      onClick={ handleClick }
      sx={{
        height: '100%',
        display: 'flex', 
        flexDirection: 'column', 
        minWidth: isMobile ? 170 : 250, 
        maxWidth: isMobile ? 170 : 250,
        minHeight: isMobile ? 300 : 380,
        maxHeight: isMobile ? 300 : 380,
        cursor: 'pointer',
      }}
    >
      <CardMedia sx={{
        position: 'relative',   // required for fill
        height: isMobile ? 160 : 220,            // give it a fixed height
        overflow: 'hidden',
      }}>
        <Image
          src={product?.thumbnail_url}
          alt="product picture"
          fill
          style={{ objectFit: 'contain', objectPosition: 'center' }}
        />
      </CardMedia>
      <Divider />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography 
          variant={ isMobile ? 'body1' : 'h6' }
          sx={{fontWeight: "bold", textTransform: 'uppercase'}}
          noWrap
        >
          { product?.brand?.name }
        </Typography>
        <Typography
          variant={ isMobile ? 'body2' : 'body1' }
        >
          { truncateText(product?.name) }
        </Typography>
      </CardContent>

      <Typography 
        color="primary" 
        sx={{
          pl:2,
          pb: 2,
          fontSize: { xs: '1.1rem', md: '1.3rem' }, 
          fontWeight: "bold" 
        }}
      >
        { formatRupiah(product?.price) }
      </Typography>
    </Card>
  )
}