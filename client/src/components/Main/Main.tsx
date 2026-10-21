import type { PopupConfig } from '../../types/types'
import { NewCard } from './Popup/NewCard/NewCard'
import Popup from './Popup/Popup'
import type { CardData } from '../../types/types'
import { EditAvatar } from './Popup/EditAvatar/EditAvatar'
import { EditProfile } from './Popup/EditProfile/EditProfile'
import { Card } from './Card/Card'
import { ImagePopup } from './Popup/ImagePopup'
import { RemoveCard } from './Popup/RemoveCard/RemoveCard'
import {useContext} from  "react"
import CurrentUserContext from '../../contexts/CurrentUserContext'

type MainProps = {
  onCardDelete: (card: CardData) => void;
  onCardLike: (card: CardData) => void;
  cards: CardData[];
  handleOpenPopup: (popup: PopupConfig) => void;
  handleClosePopup: () => void;
  popup: PopupConfig | null;
}

function Main ({onCardDelete, onCardLike, cards, handleOpenPopup, handleClosePopup, popup }: MainProps) {

    const {currentUser} = useContext(CurrentUserContext)

    const editProfilePopup: PopupConfig= {
      title: 'Editar perfil',
      children: <EditProfile />
    }

    const editAvatarPopup: PopupConfig= {
      title: 'Actualizar Avatar',
      children: <EditAvatar />
    }

    const newCardPopup: PopupConfig= {
      title: 'Nuevo lugar',
      children: <NewCard />
    }

    const handleOpenDeletePopup = (card: CardData) => {
      const removeCardPopup: PopupConfig = {
        title: 'Eliminar tarjeta',
        children: (
          <RemoveCard
            onConfirm={() => {
              onCardDelete(card)
              handleClosePopup()
            }}
            onCancel={handleClosePopup}
          />
        )
      }
      handleOpenPopup(removeCardPopup)
    }

    const handleOpenImagePopup = (card: CardData) => {
      const imagePopupConfig: PopupConfig = {
        title: '',
        children: <ImagePopup card={card} />
      }
      handleOpenPopup(imagePopupConfig)
    }

   

    return (
        <main className="content">
        <section className="profile page__section">
            <div className="profile__avatar-wrapper">
            <img className="profile__image" src={currentUser?.avatar} alt={currentUser?.name}/>
            <button
                aria-label="Editar avatar"
                className="profile__avatar-button"
                type="button"
                onClick={() => handleOpenPopup(editAvatarPopup)}
            />
            
        </div>

        <div className="profile__info">
            <h1 className="profile__title">{currentUser?.name}</h1>
            <button
                aria-label="Editar perfil"
                className="profile__edit-button"
                type="button"
                onClick={() => handleOpenPopup(editProfilePopup)}
            />
            <p className="profile__description">{currentUser?.about}</p>
        </div>

        <button
            aria-label="Agregar tarjeta"
            className="profile__add-button"
            type="button"
            onClick={() => handleOpenPopup(newCardPopup)}
        />
        </section>

        <section className="cards page__section">
            <ul className="cards__list">
              {cards.map((card) => (
                <Card key={card._id} card={card} handleOpenPopup={handleOpenImagePopup}  onCardLike={onCardLike} onCardDelete={handleOpenDeletePopup}/>
              ))} 
            </ul>
        </section>
        {popup && (<Popup title={popup.title}  isOpen={popup !== null} onClose={handleClosePopup} >{popup.children}</Popup>)}
      </main>

    )
}

export default Main
