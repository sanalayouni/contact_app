import axios from 'axios';

import {contactConstants} from './constantes';

export const listerContact=()=>{
    return async dispatch =>{
        dispatch({type:contactConstants.GET_ALL_CONTACTS_REQUEST})

        try{
          const res=await axios.get('http://127.0.0.1:3000/contact/lister')
          if (res.status ===200){
            dispatch({type:contactConstants.GET_ALL_CONTACTS_SUCCESS,
                payload:{contacts:res.data}
            })
          }
        }catch(error){
            dispatch({
                type:contactConstants.GET_ALL_CONTACTS_FAILED,
                payload:{error :error.response}
            })

        }
    }
}

export const ajouterContactActions = (contact) => {
  return async (dispatch) => {
    dispatch({ type: contactConstants.ADD_CONTACT_REQUEST });

    try {
      const res = await axios.post('http://127.0.0.1:3000/contact/ajouter', contact);

      if (res.status === 200) {
        dispatch({
          type: contactConstants.ADD_CONTACT_SUCCESS,
          payload: { contact: res.data },
        });
      } else {
        dispatch({
          type: contactConstants.ADD_CONTACT_FAILED,
          payload: { error: res.data },
        });
      }
    } catch (error) {
      dispatch({
        type: contactConstants.ADD_CONTACT_FAILED,
        payload: { error: error.message },
      });
    }
  };
};

export const supprimerContactActions = (id) => {
  return async (dispatch) => {
    dispatch({ type: contactConstants.DELETE_CONTACT_REQUEST });

    try {
      const res = await axios.delete(`http://127.0.1:3000/contact/supprimer/${id}`);
      if (res.status === 200) {
        dispatch({
          type: contactConstants.DELETE_CONTACT_SUCCESS,
          payload: { id },
        });
      } else {
        dispatch({
          type: contactConstants.DELETE_CONTACT_FAILED,
          payload: { error: res.data },
        });
      } 
    } catch (error) {
      dispatch({
        type: contactConstants.DELETE_CONTACT_FAILED,
        payload: { error: error.message },
      }); 
    }
  };
}
