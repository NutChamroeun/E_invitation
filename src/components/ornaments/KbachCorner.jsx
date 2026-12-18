import { decor } from '../../lib/images'

/**
 * 3D carved gold Khmer Kbach corner ornament (natural asset orientation: bottom-left).
 * Mirrors cleanly to fit any of the 4 card/frame corners across the entire invitation.
 */
const FLIP = {
  'bottom-left': undefined,
  'bottom-right': 'scaleX(-1)',
  'top-left': 'scaleY(-1)',
  'top-right': 'scale(-1, -1)',
}

export default function KbachCorner({ position = 'top-left', className = '' }) {
  return (
    <img
      src={decor('kbach-gold-corner')}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{ transform: FLIP[position] }}
      className={`pointer-events-none select-none object-contain drop-shadow-[0_2px_6px_rgba(62,39,77,0.24)] ${className}`}
    />
  )
}