import {useState} from 'react'
import { useContext } from 'react'
import CurrentUserContext from '../../../../contexts/CurrentUserContext'


export function NewCard() {
  const { handleAddCard } = useContext(CurrentUserContext)

  const [formData, setFormData] = useState({
    name: '',
    link: ''
  })

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
      e.preventDefault()
      handleAddCard({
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
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          
          
        />
        <span className='popup__error' id='card-name-error'></span>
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
          onChange={(e) => setFormData({...formData, link: e.target.value})}
          
        />
            <span className='popup__error' id='card-url-error'></span>
            </label>
          <button className='button popup__button' type='submit' >
            Crear
          </button>
    </form>



    )
}