import type { CardData } from '../../../types/types'
type ImagePopupProps = {
    card: CardData
}


export function ImagePopup({ card }: ImagePopupProps) {

    const {name, link} = card

    return (
        <div>
          <img alt="" className="popup__image" src={link} />
          <p className="popup__caption">{name}</p>
        </div>
    )
}