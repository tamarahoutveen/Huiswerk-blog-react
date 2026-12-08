import './InputField.css'

function InputField({inputType, placeholder, inputLabel, inputName, inputId, register, validationRules, errors ={}}){
    const hasError = Boolean(errors?.[inputName]);

    return (
        <div className="form-field-group">
            <label htmlFor={inputId}>{inputLabel}</label>
            <input name={inputName}
                   className={hasError ? 'error-input' : 'basic-input'}
                   type={inputType}
                   id={inputId}
                   placeholder={placeholder}
                   {...register(inputName, validationRules)}

            />
            {errors?.[inputName] && (
                <span className="error-message">{errors[inputName].message}</span>
            )}
        </div>
    );
}
export default InputField;