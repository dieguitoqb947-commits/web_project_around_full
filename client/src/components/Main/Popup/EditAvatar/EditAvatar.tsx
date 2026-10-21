import { useRef, useState } from 'react'
import { useContext } from 'react'
import CurrentUserContext from '../../../../contexts/CurrentUserContext'

export function EditAvatar() {
  const { handleUpdateAvatar } = useContext(CurrentUserContext)
  const avatarInputRef =  useRef<HTMLInputElement>(null)
  const [buttonDisabled, setButtonDisable] = useState(true)



    function handleInputChange() {
      if(avatarInputRef.current) {
        setButtonDisable(avatarInputRef.current.value.trim() === "")
      }
    }


  function handleSubmitAvatar (e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if(!avatarInputRef.current || avatarInputRef.current.value.trim() === ""){
      return
    } 
  
    handleUpdateAvatar(avatarInputRef.current.value)
    avatarInputRef.current.value = ""
   
    
    
  }

  return (
        <form className="popup__form" id="avatar-form" name="avatar-form" onSubmit={handleSubmitAvatar} noValidate>
            <label className="popup__field">
            <input
              className="popup__input popup__input_type_url"
              id="avatar"
              name="avatar"
              placeholder="Enlace al avatar"
              type="url"
              required
              ref={avatarInputRef}
              onChange={handleInputChange}
              />
            <span className="popup__input-error" id="avatar-input-error"></span>
            </label>
            <button
              className={`button popup__button ${buttonDisabled ? 'popup__button_disabled' : ''}`}
              type="submit"
              disabled={buttonDisabled}
            >
              Guardar
            </button>
          </form>
) 
}
