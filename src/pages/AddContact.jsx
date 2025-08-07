// Import necessary components from react-router-dom and other parts of the application.
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useState } from "react";
// Custom hook for accessing the global state.

export const AddContact = ({key}) => {
  // Access the global state and dispatch function using the useGlobalReducer hook.
  const { store, dispatch } = useGlobalReducer()
  // Estados del formulario
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")



  const crearContacto = async () => {
    try {

      const response = await fetch("https://playground.4geeks.com/contact/agendas/jaque/contacts", {
        method: 'POST',
        body: JSON.stringify({ name, phone, email, address }),
        headers: { 'Content-Type': 'application/json' }
      })
      const data = await response.json()

      dispatch({
        type: "add_contact",
        payload: data
      })

    } catch (error) {
      console.log(error)
    }
  }


  return (
    <div className="container">
      <h1 className=" display-5 p-3 text-bold text-center">Add a new contact</h1>
      <form onSubmit={(e) => e.preventDefault()} >
        <div className="mb-3">
          <label for="fullName" className="form-label">Full Name</label>
          <input type="text" onChange={(e) => setName(e.target.value)} value={name} className="form-control" id="fullName" placeholder="Full Name" />
        </div>
        <div className="mb-3">
          <label for="email" className="form-label">Email</label>
          <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} className="form-control" id="email" placeholder="Enter email" />
        </div>
        <div className="mb-3">
          <label for="phone" className="form-label">Phone</label>
          <input type="text" onChange={(e) => setPhone(e.target.value)} value={phone} className="form-control" id="phone" placeholder="Enter phone" />
        </div>
        <div className="mb-3">
          <label for="address" className="form-label">Address</label>
          <input type="text" onChange={(e) => setAddress(e.target.value)} value={address} className="form-control" id="address" placeholder="Enter address" />
        </div>

        <button type="submit" onClick={crearContacto} className="btn btn-primary col-12 my-2">Save</button>
        <Link to="/">
          <button className="btn btn-link">or get back to contacts</button>
        </Link>
      </form>
    </div>
  );
};
