import { forwardRef } from 'react'

/** Cadre de téléphone. Les écrans (PhoneScreens) se placent dedans. */
const PhoneFrame = forwardRef(function PhoneFrame({ children }, ref) {
  return (
    <div className="pf">
      <div ref={ref} className="phone">
        <div className="screen">{children}</div>
      </div>
    </div>
  )
})
export default PhoneFrame
