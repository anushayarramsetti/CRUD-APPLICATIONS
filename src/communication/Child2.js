import React from 'react'

const Child2 = (props) => {
    console.log(props)
  return (
    <div>
      {props.user && <div>
        <h1>{props.user.name}</h1>
    <p>{props.user.age}</p>
    <p>{props.user.gender}</p>
    <p>{props.user.location}</p>

      </div>}
    </div>
  )
}

export default Child2
