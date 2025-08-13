import React from 'react'
import Username from './Username'

function Table() {

    const userData = [
        {
            name: "Kevin",
            age: 24,
            city: "Rajkot"
        },
        {
            name: "Thumar",
            age: 25,
            city: "Gondal"
        },
        {
            name: "Patel",
            age: 23,
            city: "Rajkot"
        },
        {
            name: "Dhoni",
            age: 45,
            city: "Ranchi"
        }
    ]

  return (
    <>
        <h1>User Data</h1>
        <br />
        <table border={1}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>City</th>
                </tr>
            </thead>
            <tbody>
                {userData.map((data) => {
                    return <tr key={data.name}>
                        <td>{data.name}</td>
                        <td>{data.age}</td>
                        <td>{data.city}</td>
                    </tr>
                })}
            </tbody>
          </table>
          {userData.map((user) => (
              <div key={user.age}>
                  <Username user={user.name} />
              </div>
          ))}
    </>
  )
}

export default Table