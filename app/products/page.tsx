'use client'

import { Backdrop, Box, Button, Card, CircularProgress, Drawer, FormControlLabel, Grid, Pagination, Radio, RadioGroup, Skeleton, Typography, useMediaQuery, useTheme } from "@mui/material";
import { Suspense, useEffect, useRef, useState } from "react";
import ProductCard from "@/app/ui/product/product-card";
import { getProductsApi, getProductBrandsApi, getProductCategoriesApi, getProductColoursApi } from '@/app/lib/products-api'
import ProductFilter from "@/app/ui/product/product-filter";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FilterAlt, SortOutlined } from "@mui/icons-material";

export default function ProductsPage() {
  return (
    <>
      <Suspense fallback={<Skeleton />}>
        <ProductsView />
      </Suspense>
    </>
  )
}

const defaultFilters = {
  category_ids: [],
  brand_ids: [],
  colour_ids: [],
  sizes: [],
  sort_by: 'new_products',
  page: 1
}

const ProductsView = () => {
  const searchParams = useSearchParams()
  const query = searchParams.get('name')
  const router = useRouter()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const pathname = usePathname()

  const [products, setProducts] = useState([])
  const [meta, setMeta] = useState({
    current_page: 1,
    total_pages: 1,
    per_page: 10
  })
  const [isSortByOpen, setIsSortByOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [filters, setFilters] = useState(defaultFilters)

  const [brands, setBrands] = useState([])
  const [categories, setCategories] = useState([])
  const [colours, setColours] = useState([])

  const getProducts = async () => {
    setIsLoading(true)
    try {
      const response = await getProductsApi(filters)
      const res = await response.json()
  
      setProducts(res.data);
      setMeta(res.meta)
    } catch (err) {
      console.error(err);
      alert(err)
    } finally {
      setIsLoading(false);
    }
  }

  const getFilterOptions = async () => {
    try {
      const brandRes = await getProductBrandsApi()
      const colourRes = await getProductColoursApi()
      const categoryRes = await getProductCategoriesApi()
      
      setBrands(brandRes)
      setColours(colourRes)
      setCategories(categoryRes)
    } catch (err) {
      console.error(err);
      alert(err)
    } finally {
      setIsLoading(false);
    }
  }

  // re-fetch products whenever filter change
  useEffect(() => {
    const t = setTimeout(()=>{
      getProducts()
    }, 400) // 400ms Debounce

    return () => clearTimeout(t)
  }, [filters]);

  // listen to query from product search when user input a product name at the header
  useEffect(()=>{
    setFilters(prev => ({
      ...prev,
      name: query || ''
    }))
  },[query])

  // get dynamic filter options
  useEffect(()=>{
    getFilterOptions()
  },[])

  const toggleSortByDrawer = (isOpen) => {
    setIsSortByOpen(isOpen)
  }

  const toggleFilter = (isOpen) => {
    setIsFilterOpen(isOpen)
  }

  const handleChangeSortBy = (event) => {
      setFilters({...filters, sort_by: event.target.value})
      toggleSortByDrawer(false)
  }

  const handleChangeFilter = (updateParams={}) => {
    setFilters(prev => ({
      ...prev,
      page: 1,
      ...updateParams,
    }))
  }

  const clearSearch = () => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete('name')

    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  const handleClickPagination = (e,value) => {
    handleChangeFilter({ page: value })
  }    


  return (
    <>
      <Grid container spacing={2} sx={{ mt: 2, alignItems: 'start' }}>
        {/* PRODUCT FILTER */}
        <Grid 
          size={2} 
          sx={{
              position: 'sticky',
              top: { md: 10 },
              display: { xs: 'none', md: 'block' }
          }}
        >
          <ProductFilter 
            filters={filters}
            handleChangeFilter={handleChangeFilter}
            brands={brands}
            colours={colours}
            categories={categories}
          />
        </Grid>

        <Backdrop
          sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1}) }
          open={isLoading}
        >
          <CircularProgress color="inherit" />
        </Backdrop>

        {/* PRODUCT LIST */}
        <Grid
          container
          sx={{ justifyContent: isMobile ? 'center' : 'flex-start' }} 
          size={ isMobile ? 12 : 10 }
        >
          <Grid size={12} sx={{ ml: isMobile ? 0 : 4 }}>
            { query && (
              <Box sx={{display: 'flex', alignItems: 'center'}}>
                <Typography sx={{mx:2}}>Result products: {`${query}`}</Typography>
                <Button variant="outlined" onClick={clearSearch}>Reset Result</Button>
              </Box>
              ) }
            <Typography 
                variant="h6" 
                color="secondary" 
                sx={{ fontWeight:'medium', ml: isMobile ? 2 : 0 }}
              >
              PRODUCT LIST
            </Typography>
            <Box 
              sx={{
                px: isMobile ? 2 : 0,
                my: 2,
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center'
              }}
            >
              <Box>
                <Button 
                  size={ isMobile ? 'small' : 'medium' }
                  onClick={() => toggleFilter(true)} 
                  variant="outlined"
                  startIcon={ <FilterAlt /> }
                >
                  Filter
                </Button>
              </Box>
              <Box>
                <Button 
                  size={ isMobile ? 'small' : 'medium' }
                  onClick={() => toggleSortByDrawer(true)} 
                  variant="outlined"
                  startIcon={ <SortOutlined /> }
                >
                  Sort By
                </Button>
              </Box>
            </Box>
        
            {/* product list card */}
            <Grid
              container
              spacing={2}
              sx={{ justifyContent: isMobile ? 'center' : 'flex-start'}}
            >
              {
                 products.map((product, index)=>(
                  <Grid key={index} sx={{ display: 'flex' }}>  
                    <ProductCard key={index} product={product}/>
                  </Grid>
                ))
              }
            </Grid>

            {/* pagination */}
            <Box sx={{display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination
                count={meta.total_pages}
                page={meta.current_page}
                onChange={handleClickPagination}
                showFirstButton
                showLastButton
                size="small"
              />
            </Box>

            {/* sort by drawer */}
            <Drawer
              anchor="right"
              open={isSortByOpen}
              onClose={()=>{toggleSortByDrawer(false)}}
            >
              <Box sx={{m:2, minWidth: isMobile ? 200 : 300 }}>
                <Typography sx={{mb: 2}}>Sort By</Typography>
                <RadioGroup value={filters?.sort_by} onChange={handleChangeSortBy}>
                  <FormControlLabel value="new_products" control={<Radio />} label="New Products" />
                  <FormControlLabel value="old_products" control={<Radio />} label="Old Products" />
                  <FormControlLabel value="lowest_price" control={<Radio />} label="Lowest Price" />
                  <FormControlLabel value="highest_price" control={<Radio />} label="Highest Price" />
                </RadioGroup>
              </Box>
            </Drawer>

            {/* mobile filter drawer */}
            <Drawer
              anchor="left"
              open={isFilterOpen}
              onClose={()=>{toggleFilter(false)}}
            >
              <Box sx={{ maxWidth: 300, pr:3, overflowX:'hidden' }}>
                <ProductFilter 
                  filters={filters}
                  handleChangeFilter={handleChangeFilter}
                  brands={brands}
                  colours={colours}
                  categories={categories}
                />
              </Box>
            </Drawer>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
}