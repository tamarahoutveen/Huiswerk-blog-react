import './TextField.css'

function TextField({fieldLabel, fieldName, fieldId, register, validationRules, errors ={}}){
    const hasError = Boolean(errors?.[fieldName]);

    return (
        <div className="form-field-group">
            <label htmlFor={fieldId}>{fieldLabel}</label>
            <textarea
                className={hasError ? 'error-input' : 'basic-input'}
                id={fieldId}
                {...register(fieldName, validationRules)}
            >

            </textarea>
            {errors?.[fieldName] && (
                <span className="error-message">{errors[fieldName].message}</span>
            )}
        </div>
    );
}
export default TextField;