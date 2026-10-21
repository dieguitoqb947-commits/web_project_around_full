import { useRef, useState } from 'react'
import { useContext } from 'react'
import CurrentUserContext from '../../../../contexts/CurrentUserContext'

export function EditAvatar() {
  const [ error, setError] = useState('')
  const [ apiError, setApiError] = useState('')
  const { handleUpdateAvatar } = useContext(CurrentUserContext)
  const avatarInputRef =  useRef<HTMLInputElement>(null)
  const [buttonDisabled, setButtonDisable] = useState(true)



    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
      const input = event.currentTarget;
       setButtonDisable(!input.validity.valid)
       setError(input.validationMessage)
    }

    function handleInputBlur(event: React.FocusEvent<HTMLInputElement>) {
       setError(event.currentTarget.validationMessage)
    }


  async function handleSubmitAvatar (e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const input = avatarInputRef.current;
 
    if (!input || !input.validity.valid) {
      setError(input?.validationMessage ?? "");
      return;
    }
  
    try {
  await handleUpdateAvatar(input.value);
  input.value = "";
  setButtonDisable(true);
  setError("");
  setApiError("");
} catch (error) {
  setApiError(
    error instanceof Error ? error.message : "No se pudo actualizar el avatar."
  );
}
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
              onBlur={handleInputBlur}
              aria-invalid={Boolean(error)}
              aria-describedby="avatar-input-error"
              />
            <span className="popup__input-error" id="avatar-input-error">{error}</span>
            {apiError && (<span className="popup__input-error popup__input-error_visible" id="avatar-api-error">{apiError}</span>)}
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
