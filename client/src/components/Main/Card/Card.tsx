
import type { CardData } from '../../../types/types';
import { useContext } from 'react'
import CurrentUserContext from '../../../contexts/CurrentUserContext'

type CardProps = {
    card: CardData;
    handleOpenPopup: (card: CardData) => void;
    onCardDelete: (card: CardData) => void
    onCardLike: (card: CardData) => void
  }

export function Card({ onCardLike, onCardDelete, card, handleOpenPopup }: CardProps) {
    const { currentUser } = useContext(CurrentUserContext)

    const {name, link} =  card;
    const cardLikeButtonClassName = `card__like-button ${
      card.isLiked ? "card__like-button_is-active" : ""
    }` 
    

  return (
    <li className='card'>
      <img className='card__image' src={link} alt={name}  onClick={() => handleOpenPopup(card)}/>
      {card.owner === currentUser?.userId && (
        <button
          aria-label='Delete card'
          className='card__delete-button'
          type='button'
          onClick={() => onCardDelete(card)}
        />
      )}
      <div className='card__description'>
        <h2 className='card__title'>{name}</h2>
        <button
          aria-label='Like card'
          type='button'
          className={cardLikeButtonClassName}
          onClick={() => onCardLike(card)}
        />
      </div>
    </li>
  );
}
