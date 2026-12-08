import './Button.css'

function Button({label, onClick, type }) {
    return (
        <button type={type}
                onClick={onClick}
                className="primary-button"
        >
            {label}
        </button>
    );
}
export default Button;