// Import necessary hooks and components from react-router-dom and other libraries.
import { Link, useParams } from "react-router-dom";  // To use link for navigation and useParams to get URL parameters
import PropTypes from "prop-types";  // To define prop types for this component
import useGlobalReducer from "../hooks/useGlobalReducer";  // Import a custom hook for accessing the global state

// Define and export the Single component which displays individual item details.
export const Single = ({contacts, removeContact, key}) => {
  // Access the global state using the custom hook.
  const { store } = useGlobalReducer()

  // Retrieve the 'theId' URL parameter using useParams hook.
  const { theId } = useParams()
  const singleContact = store.contacts.find(todo => todo.id === parseInt(theId));

  return (
    <div className="container text-center">
      <div className="border d-flex mt-auto py-3 text-center">
        <div className="col-3 ">
          <img src="https://images.all-free-download.com/images/thumbjpg/orange_crush_514795.jpg" className="w-50 mx-2 rounded-circle" />
        </div>
        <div className="col-7 text-start mx-3">
          <h4>{contacts?.name}</h4>
          <p className="text-muted fs-5 text-bold"> <i className="fa-solid fa-location-dot"></i> {contacts?.address}</p>
          <p className="text-muted"> <i className="fa-solid fa-phone mx-2"></i> {contacts?.phone}</p>
          <p className="text-muted"> <i className="fa-solid fa-envelope mx-2"></i>{contacts.email}</p>
        </div>
        <div>
          <Link to="/demo">
            <button id= {key} type="button" className="btn btn-light"> <i className="fa-solid fa-pencil"></i></button>
          </Link>
          <button type="button" onClick= {removeContact} className="btn btn-light"> <i className="fa-solid fa-trash-can"></i></button>
        </div>
      </div>
    </div>
  );
};

// Use PropTypes to validate the props passed to this component, ensuring reliable behavior.
Single.propTypes = {
  // Although 'match' prop is defined here, it is not used in the component.
  // Consider removing or using it as needed.
  match: PropTypes.object
};
