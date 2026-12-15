// skupina prepinacov (radio) s nadpisom
// pouziva sa pre krok posunu aj pre vzhlad titulkov
// раніше це було тільки в CaptionTimingPanel, тепер окремо щоб не копіювати
import './OptionGroup.css'

// options = [{ value, label }], value = що вибрано зараз
function OptionGroup({ name, legend, options, value, onChange }) {
    return (
        // fieldset + legend - čítačka скаже назву групи перед кожним radio
        <fieldset className="option-group">
            <legend>{legend}</legend>
            <div className="option-group-options">
                {options.map((option) => (
                    // label навколо щоб клікати на всю рамку, а не тільки на кружок
                    <label key={option.value} className="option-group-item">
                        <input
                            type="radio"
                            name={name} // однакове name = одна група, стрілки ходять по ній
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </fieldset>
    )
}

export default OptionGroup
