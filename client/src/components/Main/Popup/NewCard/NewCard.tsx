import {useState} from 'react'
import { useContext } from 'react'
import CurrentUserContext from '../../../../contexts/CurrentUserContext'


export function NewCard() {
  const [ errors, setErrors] = useState({name: '', link: ''})
  const [apiError, setApiError] = useState('')

  const { handleAddCard } = useContext(CurrentUserContext)

  const [formData, setFormData] = useState({
    name: '',
    link: ''
  })

  function updateFieldError(
    event: React.ChangeEvent<HTMLInputElement> | React.FocusEvent<HTMLInputElement>
  ) {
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
      const linkInput = form.elements.namedItem('link') as HTMLInputElement;

      setErrors({
        name: nameInput.validationMessage,
        link: linkInput.validationMessage
      })

      if(!form.checkValidity()) {
        return;
      }

      try {
        await handleAddCard({
          isLiked: false,
          _id: '',
          name: formData.name,
          link: formData.link,
          owner: '',
          createdAt: ''
        })
        setFormData({
          name: '',
          link: ''
        })
        setApiError('')
      } catch (error) {
        setApiError(
          error instanceof Error ? error.message : 'No se pudo crear la tarjeta.'
        )
      }
    }

  

    return(
         <form className='popup__form' id='new-card-form' name='new-card-form' onSubmit={handleSubmit} noValidate>
            <label className='popup__field'>
                <input
          id='card-name'
          className='popup__input popup__input_type_card-name'
          name='name'
          placeholder='Título'
          minLength={2}
          maxLength={30}
          required
          type='text'
          value={formData.name}
          onChange={(e) => {setFormData({...formData, name: e.target.value}); updateFieldError(e)}}
          onBlur={(e) => updateFieldError(e)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby="card-name-error"
          
          
        />
        <span className='popup__input-error' id='card-name-error'>{errors.name}</span>
            </label>
            <label className='popup__field'>
                <input
          id='card-url'
          className='popup__input popup__input_type_url'
          name='link'
          placeholder='Enlace de la imagen'
          required
          type='url'
          value={formData.link}
          onChange={(e) => {setFormData({...formData, link: e.target.value}); updateFieldError(e)}}
          onBlur={(e) => updateFieldError(e)}
          aria-invalid={Boolean(errors.link)}
          aria-describedby="card-url-error"
        />
            <span className='popup__input-error' id='card-url-error'>{errors.link}</span>
            </label>
          <button className='button popup__button' type='submit' >
            Crear
          </button>
          {apiError && (
            <p className='popup__input-error popup__input-error_visible'>
              {apiError}
            </p>
          )}
    </form>



    )
}
