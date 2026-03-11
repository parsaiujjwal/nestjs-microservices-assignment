"use client"

import { useForm } from "react-hook-form"
import {
 TextField,
 Button,
 MenuItem,
 Radio,
 RadioGroup,
 FormControlLabel,
 FormLabel
} from "@mui/material"

export default function DynamicForm({ fields }: any) {

 const { register, handleSubmit, formState: { errors } } = useForm()

 const onSubmit = (data: any) => {
  localStorage.setItem("formData", JSON.stringify(data))
  alert("Form Saved Successfully")
 }

 const getErrorMessage = (field: any) => {
  const error = errors[field.name]

  if (!error) return ""

  if (error.type === "required") {
   return `${field.name} is required`
  }

  if (error.type === "minLength") {
   return `${field.name} must be at least ${field.minLength} characters`
  }

  if (error.type === "maxLength") {
   return `${field.name} must be less than ${field.maxLength} characters`
  }

  if (error.type === "pattern") {
   return `Invalid ${field.name}`
  }

  return ""
 }

 return (

  <form onSubmit={handleSubmit(onSubmit)}>

   {fields.map((field: any) => {

    if (field.fieldType === "TEXT") {

     return (

      <TextField
       key={field.id}
       label={field.name}
       fullWidth
       margin="normal"
       defaultValue={field.defaultValue}
       error={!!errors[field.name]}
       helperText={getErrorMessage(field)}
       {...register(field.name, {
        required: field.required,
        minLength: field.minLength,
        maxLength: field.maxLength,
        pattern:
         field.name.toLowerCase().includes("email")
          ? {
             value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
             message: "Invalid email address"
            }
          : undefined
       })}
      />

     )
    }

    if (field.fieldType === "LIST") {

     return (

      <TextField
       key={field.id}
       select
       label={field.name}
       fullWidth
       margin="normal"
       defaultValue=""
       error={!!errors[field.name]}
       helperText={getErrorMessage(field)}
       {...register(field.name, { required: field.required })}
      >

       {field.listOfValues1.map((item: any, index: number) => (

        <MenuItem key={index} value={item}>
         {item}
        </MenuItem>

       ))}

      </TextField>

     )
    }

    if (field.fieldType === "RADIO") {

     return (

      <div key={field.id} style={{ marginTop: "20px" }}>

       <FormLabel>{field.name}</FormLabel>

       <RadioGroup>

        {field.listOfValues1.map((item: any, index: number) => (

         <FormControlLabel
          key={index}
          value={item}
          control={<Radio {...register(field.name, { required: field.required })} />}
          label={item}
         />

        ))}

       </RadioGroup>

       {errors[field.name] && (
        <p style={{ color: "red" }}>
         {getErrorMessage(field)}
        </p>
       )}

      </div>

     )
    }

   })}

   <Button
    type="submit"
    variant="contained"
    style={{ marginTop: "20px" }}
   >
    Submit
   </Button>

  </form>

 )
}