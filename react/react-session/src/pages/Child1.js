import React from 'react'

const Child1 = ({ name, age, isMArried, number, address }) => {
    // console.log(props)
    return (
        <div>
            {/* <h2>{props.name}</h2>
        <p>{props.age}</p>
        <p>{props.isMArried ? "MARRIED" : "NOT MARRIED"}</p> */}

            <h2>NAME : {name}</h2>
            <p>AGE : {age}</p>
            <p>STATUS : {isMArried ? "MARRIED" : "NOT MARRIED"}</p>
            <p>NUMBER : {number}</p>
            {/* {address && <p>ADDRESS : {address}</p>} */}
            <p>ADDRESS : {address || "NA"}</p>

        </div>
    )
}

export default Child1