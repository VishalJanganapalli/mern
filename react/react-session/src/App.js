import './App.css';
import Footer from './components/Footer';
// import { Footer, Navbar } from './components/Navbar';
import NavbarComponent from './components/Navbar';
import Parent from './pages/Parent';

function App() {

  // let name = "VISHAL"
  // let isMarried = false

  // let users = [
  //   {
  //     "id": 1,
  //     "name": "John Doe",
  //     "email": "john@example.com",
  //     "age": 25,
  //     "city": "Hyderabad"
  //   },
  //   {
  //     "id": 2,
  //     "name": "Jane Smith",
  //     "email": "jane@example.com",
  //     "age": 28,
  //     "city": "Mumbai"
  //   },
  //   {
  //     "id": 3,
  //     "name": "Rahul Kumar",
  //     "email": "rahul@example.com",
  //     "age": 24,
  //     "city": "Bangalore"
  //   },
  //   {
  //     "id": 4,
  //     "name": "Priya Sharma",
  //     "email": "priya@example.com",
  //     "age": 27,
  //     "city": "Delhi"
  //   },
  //   {
  //     "id": 5,
  //     "name": "Amit Patel",
  //     "email": "amit@example.com",
  //     "age": 30,
  //     "city": "Pune"
  //   },
  //   {
  //     "id": 6,
  //     "name": "Sneha Reddy",
  //     "email": "sneha@example.com",
  //     "age": 22,
  //     "city": "Chennai"
  //   },
  //   {
  //     "id": 7,
  //     "name": "Vikram Singh",
  //     "email": "vikram@example.com",
  //     "age": 29,
  //     "city": "Kolkata"
  //   },
  //   {
  //     "id": 8,
  //     "name": "Ananya Gupta",
  //     "email": "ananya@example.com",
  //     "age": 26,
  //     "city": "Jaipur"
  //   },
  //   {
  //     "id": 9,
  //     "name": "Arjun Mehta",
  //     "email": "arjun@example.com",
  //     "age": 31,
  //     "city": "Ahmedabad"
  //   },
  //   {
  //     "id": 10,
  //     "name": "Kavya Nair",
  //     "email": "kavya@example.com",
  //     "age": 23,
  //     "city": "Kochi"
  //   }
  // ]

  // function buttonClick() {
  //   console.log("NORMAL FUNCTION CLICKED")
  // }

  // const buttonClick2 = () => {
  //   console.log("ARROW FUNCTION CLICKED")
  // }

  return (
    // <div className="App">
    //   <img />
    //   <input className='' />
    //   <h1 style={{ color: 'red', backgroundColor: "darkblue" }}>name : {name}</h1>
    //   <h2>{isMarried ? "YES MARRIED" : "NOT MARRIED"}</h2>
    // </div>

    // <div>
    //   {users.map((user, index) => {
    //     return <div key={user.id}>
    //       <h3>Name : {user.name}</h3>
    //       <p>Email : {user.email}</p>
    //       <p>Age : {user.age} - City : {user.city}</p>
    //     </div>
    //   })}

    //   <button onClick={buttonClick()}>FUNCTION</button>
    //   <button onClick={buttonClick2()}>FUNCTION2</button>
    //   <button onClick={() => buttonClick()}>FUNCTION</button>
    //   <button onClick={() => buttonClick2()}>FUNCTION2</button> 
    //  </div> 

    <div>
        {/* <NavbarComponent/>
        <Footer/> */}
        {/* <Navbar/>
        <Footer/> */}

        <Parent/>
    </div>
  );
}

export default App;
