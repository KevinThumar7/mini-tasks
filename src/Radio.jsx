import React, { useState } from 'react'

function Radio() {

  const [gender, setGender] = useState("")
  const [city, setCity] = useState("")
  
  const handleClick = (e) => {
    setGender(e.target.value)
  }

  const handleChange = (e) => {
    setCity(e.target.value)
  }

  return (
    <>
      <h1>User Details</h1>
      <br />
      <h2>Select Your Gender : {gender}</h2>
      <input onClick={handleClick} type="radio" name='gender' id='male' value="Male" />
      <label htmlFor="male">Male</label>
      <input onClick={handleClick} type="radio" name='gender' id='female' value="Female" />
      <label htmlFor="female">Female</label>
      <br />
      <br />
      <h2>Select City : {city}</h2>
      <br />
      <select onChange={handleChange} name="city" id="city">
        <option value="">Select</option>
        <option value="Rajkot">Rajkot</option>
        <option value="Gondal">Gondal</option>
        <option value="Dubai">Dubai</option>
        <option value="London">London</option>
      </select>
    </>
  )
}

export default Radio