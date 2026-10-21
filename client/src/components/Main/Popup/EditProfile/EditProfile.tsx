import { useState } from "react"
import { useContext } from 'react'
import CurrentUserContext from "../../../../contexts/CurrentUserContext"

export function EditProfile() {
    const { currentUser, handleUpdateProfile } = useContext(CurrentUserContext)

   const [formData, setFormData] = useState({
    name: currentUser?.name ?? '',
    description: currentUser?.about ?? ''
   })

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    handleUpdateProfile(formData.name, formData.description)
    setFormData({
      name: '',
      description: ''
    })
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
              maxLength={40}
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <span className="popup__input-error" id="name-input-error"></span>
            </label>
            <label className="popup__field">
            <input
              className="popup__input popup__input_type_description"
              id="description"
              name="description"
              placeholder="Acerca de mí"
              type="text"
              minLength={2}
              maxLength={200}
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            <span
              className="popup__input-error"
              id="description-input-error"
            ></span>
            </label>

            <button
              className="button popup__button"  
              type="submit"
              disabled={!formData.name || !formData.description}
            >
              Guardar
            </button>
          </form>
        
    )
}
