import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Input from './Input.jsx'
import Checkbox from "./Checkbox.jsx"
import Radio from './Radio.jsx'
import Table from './Table.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Table />
    <br />
    <hr />
    <br />
    <Radio />
    <br />
    <hr />
    <br />
    <Checkbox />
    <br />
    <hr />
    <br />
    <Input />
  </StrictMode>
)
