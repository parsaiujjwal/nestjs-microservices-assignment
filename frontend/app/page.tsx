"use client"

import DynamicForm from "../components/DynamicForm"
import formData from "../data/form.json"

export default function Page() {

 return (

  <div style={{
   maxWidth: "600px",
   margin: "50px auto"
  }}>

   <h2>Signup Form</h2>

   <DynamicForm fields={formData.data} />

  </div>

 )

}