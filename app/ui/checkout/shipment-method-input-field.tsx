'use client'

import { SHIPPING_OPTIONS } from "@/app/constant/checkout-constant";
import { Box, Divider, FormControlLabel, Paper, Radio, RadioGroup, Typography } from "@mui/material";
import Image from "next/image";
import { Controller } from "react-hook-form";

export default function ShipmentMethodInputField({
  control,
  formErrors
}){

  const formatRupiah = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Paper elevation={3} sx={{ p:3, my: 4 }}>
      {/* Shipping Method — via Controller */}
      <Typography 
        variant="body1" 
        sx={{
          mb: 1,
          fontWeight: 'bold', 
          textTransform:'uppercase'
        }} 
      >
        Shipment Method
      </Typography>
      <Controller
        name="shipment_method"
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
                  <Box 
                    sx={{ 
                      p:1,
                      my: 0.5,
                      minWidth: 200,
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid',
                      borderRadius: 0.8,
                      borderColor: 'divider'
                    }}
                  >
                    <Image
                      src={opt.img}
                      alt="product picture"
                      width={90}
                      height={50}
                      style={{ objectFit: 'contain', objectPosition: 'center' }}
                    />
                    <Divider sx={{mx:1}} orientation="vertical" variant="middle" flexItem/>
                    <Box>
                      <Typography 
                        sx={{ 
                          fontWeight: 'bold', 
                          fontSize: '1rem' 
                          }}
                        >
                        {formatRupiah(opt.price)}
                      </Typography>
                      <Typography 
                        sx={{ fontSize: '0.8rem' }}>Regular</Typography>
                    </Box>
                    
                  </Box>
                }
              />
            ))}
          </RadioGroup>
        )}
      />
      { formErrors.shipment_method && (
        <Typography color="error" variant="caption" sx={{ pl: 2 }}>
          { formErrors.shipment_method?.message }
        </Typography>
      )}
    </Paper>
  )
}
