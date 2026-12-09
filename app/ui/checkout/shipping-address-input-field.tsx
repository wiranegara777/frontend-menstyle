'use client'

import { Box, Paper, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";

export default function ShippingAddressInputField({
  control,
}) {

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography 
        variant="body1" 
        sx={{
          fontWeight: 'bold', 
          textTransform:'uppercase',
          mb: 2
        }} 
        gutterBottom
      >
        Shipping Address
      </Typography>
      
        {/* Shipping Section */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Controller
            name="shipment_recepient_name"
            control={control}
            defaultValue=""
            rules={{ required: "Name is required" }}
            render={({ field, fieldState }) => (
              <TextField
                fullWidth
                label="Full Name"
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />   

          <Controller
            name="shipment_recepient_phone"
            control={control}
            defaultValue=""
            rules={{
              required: 'Phone is required',
              pattern: { value: /^0\d{11,12}$/, message: 'Invalid Phone, Start with 08xx' },
            }}
            render={({ field, fieldState }) => (
              <TextField
                fullWidth
                label="Phone"
                type="number"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                {...field}
              />
            )}
          />

          <Controller
            name="shipment_street_address"
            control={control}
            defaultValue=""
            rules={{ required: "Address is required" }}
            render={({ field, fieldState }) => (
              <TextField
                fullWidth
                multiline
                label="Street Address"
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="shipment_city"
            control={control}
            defaultValue=""
            rules={{ required: "City is required" }}
            render={({ field, fieldState }) => (
              <TextField
                fullWidth
                label="City"
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="shipment_postal_code"
            control={control}
            defaultValue=""
            rules={{ 
              required: "Postal Code is required", 
              pattern: { value: /^\d{3,10}$/, message: 'Only Number and max 10 digits' },
            }}
            render={({ field, fieldState }) => (
              <TextField
                fullWidth
                label="Postal Code"
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="shipment_note"
            control={control}
            defaultValue=""
            render={({ field, fieldState }) => (
              <TextField
                fullWidth
                multiline
                label="Notes"
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />   
        </Box>
    </Paper>
  )
}