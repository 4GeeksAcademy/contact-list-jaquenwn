export const contactList=()=>{
  return{
  slug: "string",
  contacts: [
    // {
    //   "name": "Jose luis",
    //   "phone": "string",
    //   "email": "string",
    //   "address": "string",
    //   "id": 0
    // },
    // {
    //   "name": "Javier",
    //   "phone": "string",
    //   "email": "string",
    //   "address": "string",
    //   "id": 1
    // }

  ]
}}
 

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_contact':
      
      const { name,  phone, email, address, id } = action.payload

      return {
        ...store,
        contacts: store.contacts.map((contact) => contact.id === id ? { ...contact, name, phone, email, address } : contact)
      };
    case 'load_contacts':
      return {
        ...store,
        contacts: action.payload
      }
   
    default:
      throw Error('Unknown action.');
  }    
}
