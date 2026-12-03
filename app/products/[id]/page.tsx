'use client'

import { Box, Button, Chip, Divider, Grid, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { use, useEffect, useState } from "react";
import { getProductsShowApi } from "@/app/lib/products-api";
import { useParams, useRouter } from "next/navigation";
import ProductImageSlider from "@/app/ui/product/product-image-slider";
import { useCart } from "@/app/providers/cart-provider";
import { Category, ShoppingBagOutlined } from "@mui/icons-material";

export default function ProductsDetailPage ({ params }) {
  const { id } = useParams()
  const { addCartItem, cartItems } = useCart()
  const router = useRouter()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  const [product, setProduct] = useState({ 
    name: '',
    brand: {},
    images: [] 
  })
  const [isLoading, setIsLoading] = useState(true)

  const isProductInsideCart = cartItems.some(item => item.product_id === product?.id)

  const getProductSingle = async (productId) => {
    try {
      const response = await getProductsShowApi(productId)
      setProduct(response.data);
      console.log('res', response.data)
    } catch (err) {
      console.error(err);
      alert(err)
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(()=>{
    setIsLoading(true)
    getProductSingle(id)
    
  },[id])

  const handleClickAddCart = () => {
    addCartItem(product.id)
    // router.push('/cart')
  }

  const formatRupiah = (price='') => {
    const number = parseInt(price.replace(/[^0-9.]/g, ''), 10);
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(number);
  }

  return (
    <>
      { 
        isLoading ? (
            <Typography variant="h5">LOADING</Typography> 
          ) : (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md:6 }} sx={{ p: isMobile ? 1 : 5 }}>
                <ProductImageSlider images={ product.images } />
              </Grid>
              <Grid size={{xs: 12, md: 6}} sx={{ p: isMobile ? 1 : 5 }}>
                <Box>
                  <Typography 
                    sx={{ 
                      fontSize: '2.5rem', 
                      fontWeight: 'bold', 
                      textTransform:'uppercase' 
                    }}
                  >
                    {product.brand.name}
                  </Typography>
                  <Typography 
                    sx={{ 
                      fontSize: '1.3rem' 
                    }}
                  >
                    {product.name}
                  </Typography>

                  <Typography  
                    color="primary"
                    sx={{ fontSize: '2rem', fontWeight: 'bold', letterSpacing: 3, my:2}}
                  > 
                    { formatRupiah(product.price) }
                  </Typography>
                </Box>

                <Divider />

                <Box sx={{ my:4 }}>
                  <Button 
                    onClick={ handleClickAddCart } 
                    variant="contained"
                    size="large"
                    disabled={ isProductInsideCart }
                    startIcon={<ShoppingBagOutlined />}
                  >
                    { isProductInsideCart ? 'In Cart' : 'Add to cart' }
                  </Button>
                </Box>

                <Typography variant="h6" sx={{my:2}}>Product Detail</Typography>
                
                <Grid container spacing={1} container>
                  <Grid size={4}>
                      <Typography sx={{fontWeight: 'bold'}}>Category </Typography>
                  </Grid>
                  <Grid size={8}> 
                    <Typography>{product.category.name}</Typography>
                  </Grid>
                </Grid>
                <Divider sx={{my:1}} />

                <Grid container spacing={1} container>
                  <Grid size={4}>
                      <Typography sx={{fontWeight: 'bold'}}>Brand </Typography>
                  </Grid>
                  <Grid size={8}> 
                    <Typography sx={{textTransform: 'uppercase'}}>{product.brand.name}</Typography>
                  </Grid>
                </Grid>
                <Divider sx={{my:1}} />

                <Grid container spacing={1} container>
                  <Grid size={4}>
                      <Typography sx={{fontWeight: 'bold'}}>Size </Typography>
                  </Grid>
                  <Grid size={8}> 
                    <Typography sx={{textTransform: 'uppercase'}}>{product.size}</Typography>
                  </Grid>
                </Grid>
                <Divider sx={{my:1}} />

                <Grid container spacing={1} container>
                  <Grid size={4}>
                      <Typography sx={{fontWeight: 'bold'}}>Colour </Typography>
                  </Grid>
                  <Grid size={8}> 
                    <Typography>{product.colour.name}</Typography>
                  </Grid>
                </Grid>
                <Divider sx={{my:1}} />
                
                <Grid container spacing={1} container>
                  <Grid size={4}>
                      <Typography sx={{fontWeight: 'bold'}}>Stock </Typography>
                  </Grid>
                  <Grid size={8}> 
                    <Chip 
                      label={ product.stock > 0 ? 'In Stock' : 'Out of Stock' } 
                      color={ product.stock > 0 ? "success" : "error" }
                    />
                  </Grid>
                </Grid>
                <Divider sx={{my:1}} />

                <Grid container spacing={1} container>
                  <Grid size={4}>
                      <Typography sx={{fontWeight: 'bold'}}>Description </Typography>
                  </Grid>
                  <Grid size={8}> 
                    <Typography>{product.description}</Typography>
                  </Grid>
                </Grid>
                <Divider sx={{my:1}} />
                
              </Grid>
            </Grid>
          ) 
      }
    </>
  );
}