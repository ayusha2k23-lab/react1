
import React from "react";
import "./App.css";
import GroceryList from "./components/GroceryList";
// import {useform} from "react-hook-form"

// function App() {

//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm()

//   return (
//     <form>

//     <div>
//       <label> First Name:</label>
//       <input{...register("firstName:")} />
//     </div>
//     <br/>

//     <div>
//       <label>Middle Name:</label>
//       <input{...register("Middle Name:")} />    
//       </div>
//     <br/>

//     <div>
//       <label>Last Name:</label>
//       <input{...register("Last Name:")}/>
//     </div>
//     <br/>
//     </form>
//   )
// }

function App(){
  return(
    <div>
      <GroceryList/>
    </div>
  );
}

export default App;
 
<GroceryList/>