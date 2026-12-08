import { Box, Card, CardContent, Divider, Grid, Typography } from "@mui/material"

export default function OrderSummaryTotal({
  items,
  shipmentMethodCost,
  paymentMethodCost,
  shipmentDiscount,
  total=0
}) {
  const subTotal = (item) => {
    const price = item?.product?.price
    const subTotal = price * item.quantity

    return subTotal
  }

  const formatRupiah = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Card>
      <Typography 
        variant="body1" 
        sx={{
          pl: 2,
          pt: 2,
          fontWeight: 'bold', 
          textTransform:'uppercase'
        }} 
      > 
        Order Summary
      </Typography>
      <CardContent>
        <Grid container spacing={1}>
          <Grid size={7}>
            <Typography sx={{fontWeight: 'bold'}}>Product</Typography>
          </Grid>
          <Grid size={1}>
            <Typography sx={{fontWeight: 'bold'}}>Qty</Typography>
          </Grid>
          <Grid size={4}> 
            <Typography sx={{ fontWeight: 'bold', textAlign: 'end'}}>Sub Total</Typography>
          </Grid>
        </Grid>
        <Divider sx={{my:1}} />

        {/* item sub total */}
        {  
            items.map((item, index) => (
              <Box key={index}>
                <Grid container spacing={1}>
                  <Grid size={7}>
                    <Typography sx={{fontSize: '0.9rem'}}>{ item?.product?.name }</Typography>
                  </Grid>
                  <Grid size={1}>
                    <Typography>{ item.quantity }</Typography>
                  </Grid> 
                  <Grid size={4}> 
                    <Typography 
                      sx={{
                        fontSize: '0.9rem', 
                        textAlign: 'end'
                        }}
                    >
                      { formatRupiah(subTotal(item)) }
                    </Typography>
                  </Grid>
                </Grid>
                <Divider sx={{my:1}} />
              </Box>
            ))
          }
          {/* shipment fee */}
          <Grid sx={{mt:2}} container spacing={1}>
            <Grid size={8}>
              <Typography sx={{ fontSize: '0.9rem' }}>Shipment Fee</Typography>
            </Grid>
            <Grid size={4}> 
              <Typography 
                sx={{ 
                  fontSize: '0.9rem', 
                  textAlign: 'end' 
                  }}
              >
                { formatRupiah(shipmentMethodCost) }
              </Typography>
            </Grid>
          </Grid>
          <Divider sx={{ my:1 }} />

          {/* shipment Discount */}
          { 
            shipmentDiscount < 0 && (
              <>
                <Grid sx={{mt:2}} container spacing={1}>
                  <Grid size={8}>
                    <Typography sx={{ fontSize: '0.9rem' }}>Shipment Discount</Typography>
                  </Grid>
                  <Grid size={4}> 
                    <Typography 
                      sx={{ 
                        fontSize: '0.9rem', 
                        textAlign: 'end' 
                        }}
                    >
                      { formatRupiah(shipmentDiscount) }
                    </Typography>
                  </Grid>
                </Grid>
                <Divider sx={{ my:1 }} />
              </>
            )
          }

          {/* payment fee */}
          <Grid sx={{mt:2}} container spacing={1}>
            <Grid size={8}>
              <Typography sx={{ fontSize: '0.9rem' }}>Payment Fee</Typography>
            </Grid>
            <Grid size={4}> 
              <Typography 
                sx={{ 
                  fontSize: '0.9rem', 
                  textAlign: 'end' 
                  }}
              >
                { formatRupiah(paymentMethodCost) }
              </Typography>
            </Grid>
          </Grid>
          <Divider sx={{ my:1 }} />
          
          {/* grand total */}
          <Grid sx={{mt:2}} container spacing={1}>
            <Grid size={8}>
              <Typography sx={{ fontSize: '1.2rem', fontWeight: 'bold'}}>Total</Typography>
            </Grid>
            <Grid size={4}> 
              <Typography 
                sx={{ 
                  fontWeight: 'bold',
                  fontSize: '1.2rem', 
                  textAlign: 'end' 
                }}
              >
                { formatRupiah(total) }
              </Typography>
            </Grid>
          </Grid>
      </CardContent>
    </Card>
  )
}