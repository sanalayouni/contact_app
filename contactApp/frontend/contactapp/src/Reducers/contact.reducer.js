import { contactConstants } from "../Actions/constantes";

const initialState = {
  contacts: [],
  loading: false,
  error: null,
  createdc:{},
  message:' '
};

export default (state = initialState, action) => {
  switch (action.type) {
    case contactConstants.GET_ALL_CONTACTS_REQUEST:
      return {
        ...state,
        loading: true,
      };

    case contactConstants.GET_ALL_CONTACTS_SUCCESS:
      return {
        ...state,
        loading: false,
        contacts: action.payload.contacts,
      };

    case contactConstants.GET_ALL_CONTACTS_FAILED:
      return {
        ...state,
        loading: false,
        error: action.payload.error,
      };

      case contactConstants.ADD_CONTACT_REQUEST:
      return {
        ...state,
        loading: false,
        error: null,
      };
    case contactConstants.ADD_CONTACT_SUCCESS:
      return {  
        createdc: action.payload.contact,
        loading: false}
    case contactConstants.ADD_CONTACT_FAILED:
      return {       
        ...state,
        loading: false,
        error: action.payload.error,
      };
    case contactConstants.DELETE_CONTACT_REQUEST:
      return {  
        ...state,
        loading: true,
      };
    case contactConstants.DELETE_CONTACT_SUCCESS:
      return {
        ...state,
        loading: false,
        contacts: state.contacts.filter(contact => contact._id !== action.payload.id),
      };
    case contactConstants.DELETE_CONTACT_FAILED:
      return {
        ...state,
        loading: false,
        error: action.payload.error,
      };
      

    default:
      return state;
  }

  
};
