import './Button.css'

// Tlačidlo podľa Simple Design System (varianty primary a neutral)
function Button({ variant = 'neutral', children, ...props }) {
    return (
        <button type="button" className={`button button-${variant}`} {...props}>
            {children}
        </button>
    )
}

export default Button   
