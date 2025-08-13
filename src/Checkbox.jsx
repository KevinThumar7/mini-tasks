import React, { useState } from 'react'

function Checkbox() {

    const [skill, setSkill] = useState([])
    
    const handleClick = (e) => {
        if (e.target.checked) {
            setSkill([...skill, e.target.value])
        } else {
            setSkill([...skill.filter((s)=> s != e.target.value)])
        }
    }

    return (
        <>
            <h1>User Skills</h1>
            <br />
            <input onClick={handleClick} type="checkbox" id='html' value="HTML" />
            <label htmlFor="html">HTML</label>
            <br />
            <br />
            <input onClick={handleClick} type="checkbox" id='css' value="CSS" />
            <label htmlFor="css">CSS</label>
            <br />
            <br />
            <input onClick={handleClick} type="checkbox" id='javascript' value="Javascript" />
            <label htmlFor="javascript">Javascript</label>
            <br />
            <br />
            <input onClick={handleClick} type="checkbox" id='react' value="React JS" />
            <label htmlFor="react">React JS</label>
            <br />
            <br />
            <input onClick={handleClick} type="checkbox" id='node' value="Node JS" />
            <label htmlFor="node">Node JS</label>
            <br />
            <br />
            <h2>SKILLS : {skill}</h2>
        </>
  )
}

export default Checkbox