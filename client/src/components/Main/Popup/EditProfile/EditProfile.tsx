import { useState } from "react"
import { useContext } from 'react'
import CurrentUserContext from "../../../../contexts/CurrentUserContext"

export function EditProfile() {
  const [errors, setErrors] = useState({name: '', description: ''})
  const [apiError, setApiError] = useState('')
    const { currentUser, handleUpdateProfile } = useContext(CurrentUserContext)

   const [formData, setFormData] = useState({
    name: currentUser?.name ?? '',
    description: currentUser?.about ?? ''
   })

   function updateFieldError(event: React.ChangeEvent<HTMLInputElement> | React.FocusEvent<HTMLInputElement>) {
    const { name, validationMessage } = event.currentTarget;
    setErrors((previous) => ({
      ...previous,
      [name]: validationMessage
    }));
    setApiError('')
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget;
    const nameInput = form.elements.namedItem('name') as HTMLInputElement;
    const descriptionInput = form.elements.namedItem('description') as HTMLInputElement;

    setErrors({
      name: nameInput.validationMessage,
      description: descriptionInput.validationMessage
    })

    if(!form.checkValidity()) {
      return;
    }

    try {
      await handleUpdateProfile(formData.name, formData.description)
      setFormData({
        name: '',
        description: ''
      })
      setApiError('')
    } catch (error) {
      setApiError(
        error instanceof Error ? error.message : 'No se pudo actualizar el perfil.'
      )
    }
  }



    return  (
        <form className="popup__form" id="edit-profile-form" name="edit-profile-form" onSubmit={handleSubmit} noValidate>
            <label className="popup__field">
            <input
              className="popup__input popup__input_type_name"
              id="name"
              name="name"
              placeholder="Nombre"
              type="text"
              minLength={2}
              maxLength={30}
              required
              value={formData.name}
              onChange={(e) => {setFormData({ ...formData, name: e.target.value });updateFieldError(e)}}
              onBlur={updateFieldError}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="name-input-error"
              
            />
            <span className="popup__input-error" id="name-input-error">{errors.name}</span>
            </label>
            <label className="popup__field">
            <input
              className="popup__input popup__input_type_description"
              id="description"
              name="description"
              placeholder="Acerca de mí"
              type="text"
              minLength={2}
              maxLength={30}
              required
              value={formData.description}
              onChange={(e) => {setFormData({ ...formData, description: e.target.value });updateFieldError(e)}}
              onBlur={updateFieldError}
              aria-invalid={Boolean(errors.description)}
              aria-describedby="description-input-error"
            />
            <span
              className="popup__input-error"
              id="description-input-error"
            >{errors.description}</span>
            </label>

            <button
              className="button popup__button"  
              type="submit"
            >
              Guardar
            </button>
            {apiError && (
              <p className="popup__input-error popup__input-error_visible">
                {apiError}
              </p>
            )}
          </form>
        
    )
}
