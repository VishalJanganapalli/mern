import React from 'react'

const Child2 = ({user, array}) => {
    console.log(user,array)
  return (
    <div>
        {/* <h4>{props.user.name}</h4> */}
        {/* <h4>{user.name}</h4>
        <h5>{user.age}</h5>
        <h5>{user.city}</h5>
        <h5>{user.email}</h5> */}

        {array.map((val)=>{
            return <div>{val}</div>
        })}
    </div>
  )
}

export default Child2