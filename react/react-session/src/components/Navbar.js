

// export default function Navbar(){
//     return (
//         <div>
//             NAVBAR
//         </div>
//     )
// }

// export default Navbar


// const Navbar = () => {
//     return (
//         <div>
//             NAVBAR COMPONENT
//         </div>
//     )
// }

// export default Navbar


// function Navbar() {
//     return (
//         <div>
//             NAVBAR
//         </div>
//     )
// }

// const Footer = () => {
//     return (
//         <div>
//             Footer
//         </div>
//     )
// }

// export { Navbar, Footer }





import React from 'react'
import styles from "./Navbar.module.css";

const buttonStyles = {
    color : "blue",
    backgroundColor : "grey"
}



const Navbar = () => {
  return (
    <div>
        {/* INLINE STYLING */}
        {/* <button style={{color:'green', padding:'10px 20px'}}>NAVBAR</button> */}

        {/* INTERNAL */}
        {/* <button style={buttonStyles}>NAVBAR</button> */}

        {/* EXTERNAL - using seperate css file */}
        <button className={styles.btn}>NAVBAR</button>

    </div>
  )
}

export default Navbar

