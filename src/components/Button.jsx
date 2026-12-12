// tlacidlo zo SDS (primary / neutral)
// jedno pre celu appku aby vsetky vyzerali rovnako
import './Button.css'

// primary = темна, neutral = сіра
// ...props - все інше (onClick, aria, ref) просто передаєм в button
function Button({ variant = 'neutral', children, ...props }) {
    return (
        // type button щоб не відправляло форму
        <button type="button" className={`button button-${variant}`} {...props}>
            {children}
        </button>
    )
}

export default Button
