'use client'

import { Box, Button, Divider, Grid, Stack, Typography } from "@mui/material";
import { use, useEffect, useState } from "react";
import { getProductsShowApi } from "@/app/lib/products-api";
import { useParams, useRouter } from "next/navigation";
import ProductImageSlider from "@/app/ui/product/product-image-slider";
import { useCart } from "@/app/providers/cart-provider";

export default function ProductsDetailPage ({ params }) {
  const { id } = useParams()
  const { add } = useCart()
  const router = useRouter()
  
  const [product, setProduct] = useState({ 
    name: '',
    brand: {},
    images: [] 
  })
  const [isLoading, setIsLoading] = useState(true)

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
    add(product.id, 1)
    router.push('/cart')
  }

  return (
    <>
      { 
        isLoading ? (
            <Typography variant="h5">LOADING</Typography> 
          ) : (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md:6 }}>
                <ProductImageSlider images={ product.images } />
              </Grid>
              <Grid size={{xs: 12, md: 6}}>
                <Box>
                  <Typography variant="h5">{product.brand.name}</Typography>
                  <Typography variant="h6">{product.name}</Typography>

                  <Typography variant="h4" sx={{my:2}}>Rp { product.price }</Typography>
                </Box>

                <Divider />
                <Typography variant="h6">Product Detail</Typography>
                <Grid spacing={1} container>
                  <Grid size={2}>
                    <Typography>Category: </Typography>
                  </Grid>
                  <Grid size={8}> 
                    <Typography>{product.category.name}</Typography>
                  </Grid>
                </Grid>
                <Grid spacing={1} container>
                  <Typography>Brand: </Typography>
                  <Typography>{product.brand.name}</Typography>
                </Grid>
                <Grid spacing={1} container>
                  <Typography>Size: </Typography>
                  <Typography>{product.size}</Typography>
                </Grid>
                <Grid spacing={1} container>
                  <Typography>Colour: </Typography>
                  <Typography>{product.colour.name}</Typography>
                </Grid>
                <Grid spacing={1} container>
                  <Typography>Stock: </Typography>
                  <Typography>{product.stock}</Typography>
                </Grid>
                <Grid spacing={1} container>
                  <Typography>Description: </Typography>
                  <Typography>{product.description}</Typography>
                </Grid>
                
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                  <Button onClick={ handleClickAddCart } variant="contained">Add to cart</Button>
                </Box>
              </Grid>
            </Grid>
          ) 
      }
    </>
  );
}