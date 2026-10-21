import type { RemoveCardProps } from '../../../../types/types'

export function RemoveCard({ onConfirm, onCancel }: RemoveCardProps) {
  return (
    <div className="popup__confirmation">
      <p className="popup__confirmation-text">¿Seguro que quieres eliminar esta tarjeta?</p>
      <div className="popup__confirmation-actions">
        <button className="button popup__button" type="button" onClick={onConfirm}>
          Eliminar
        </button>
        <button className="button popup__button" type="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </div>
  )
}
