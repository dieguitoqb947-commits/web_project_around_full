import type { PopupProps } from '../../../types/types'


function Popup (props: PopupProps) {
  
    const {title, children, isOpen, onClose } =  props
    return (
        <div className={`popup ${isOpen ? 'popup_is-opened' : ''}`}>
      <div
        className={`popup__content ${
          !title ? 'popup__content_content_image' : ''
        }`}
      >
        <button
          aria-label='Close modal'
          className='popup__close'
          type='button'
          onClick={onClose}
        />
        
        {title && <h3 className='popup__title'>{title}</h3>}

        {children}
      </div>
    </div>
    )
}

export default Popup