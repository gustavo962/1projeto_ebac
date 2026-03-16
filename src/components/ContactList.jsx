import { useSelector, useDispatch } from "react-redux";
import { removeContact } from "../store/contactsSlice";

function ContactList() {
  const contacts = useSelector((state) => state.contacts.items);
  const dispatch = useDispatch();

  return (
    <ul>
      {contacts.map((contact) => (
        <li key={contact.id}>
          {contact.fullName} - {contact.email} - {contact.phone}

          <button onClick={() => dispatch(removeContact(contact.id))}>
            Remover
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ContactList;