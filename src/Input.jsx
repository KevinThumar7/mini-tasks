import { useState } from 'react'

function Input() {

  const valueChange = (e) => {
    setValue(e.target.value)
  }

  const handleClick = () => {
    setValue("")
  }

  const [value, setValue] = useState("")

  return (
    <>
      <h1>Enter your Input</h1>
      <input type="text" name="" id="" value={value} onChange={valueChange} />
      <button onClick={handleClick}>Clear Input</button>
      <br />
      <h3>User Input: {value}</h3>
    </>
  )
}

export default Input
