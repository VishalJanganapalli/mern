import React from 'react'
import Child1 from './Child1'
import Child2 from './Child2'

const Parent = () => {

    let name = "VISHAL"
    let age = 25
    let isMArried = true

    let user =  {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "age": 25,
      "city": "Hyderabad"
    }

    let numbersArray = ["MANGO", "APPLE", "CARROT", "BANANA"]
    

  return (
    <div>
        
        {/* <Child1 name={name} age={age} isMArried={true} number="8877766554"/> */}

        <Child2 user={user} array={numbersArray}/>

    </div>
  )
}

export default Parent