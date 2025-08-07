
import { Link, useParams } from "react-router-dom";  // To use link for navigation and useParams to get URL parameters
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Single } from "./Single";
import { useEffect } from "react";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	 const getAgenda = async () => {
    try {
      const res = await fetch("https://playground.4geeks.com/contact/agendas/jaque")
      console.log(res)
      if (res.status === 404) {
        crearAgenda()
        return
      }
      const data = await res.json()
	  dispatch ({
		type: "load_contacts",
		payload: data.contacts
	  })
    } catch (error) {
      console.log(error)
    }
  }
  const crearAgenda = async () => {
    try {
      const newAgenda = await fetch("https://playground.4geeks.com/contact/agendas/jaque", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
      console.log(newAgenda)
    } catch (error) {
      console.log(error)
    }
  }

  const removeContact = async(id) => {
    try {
      const deleteContact =await fetch( `https://playground.4geeks.com/contact/agendas/jaque/contacts/${id}`,  {
          method: 'DELETE',
          headers: {  'Content-Type': 'application/json'  }
        }  )
        console.log (deleteContact)
        if (deleteContact.status == 204) {
          getAgenda()
        }
    } catch (error) {
      console.log(error)
    }

  }

  useEffect(() => {
	getAgenda()
  }, [])

	return (
		<div className="text-center  mt-5">
			<div className="container d-flex">
				<h1 className="col-8 text-start mx-3">Contact List</h1>

				<div className="ml-auto">
					<Link to="/demo">
						<button className="btn btn-success">Add Contact</button>
					</Link>
				</div>
			</div>
			<div>
				<ul>
					{store && store.contacts?.map((item) => {
						return (
							<li 
								key={item.id}  // React key for list items.
								className="list-group-item d-flex justify-content-between">
								<Single contacts={item} key = {item.id} removeContact= {() => removeContact(item.id)}/>
							</li>
						);
					})}
				</ul>
			</div>
		</div>
	);
}; 