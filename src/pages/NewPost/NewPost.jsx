import './NewPost.css'
import {useForm} from 'react-hook-form';
import InputField from "../../components/InputField/InputField.jsx";
import TextField from "../../components/TextField/TextField.jsx";

function NewPost() {

    const {register, handleSubmit, formState: {errors}} = useForm({
        mode: "onChange",
    });

    function handleFormSubmit(data) {
        console.log(data);
    }


    return (
        <main>
            <section className="main-content">
                <div className="inner-container">
                    <h1>Post toevoegen</h1>
                    <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
                        <InputField
                            inputLabel="Titel"
                            inputType="text"
                            inputId="title"
                            placeholder="Titel"
                            inputName="title"
                            validationRules={{
                                required: {
                                    value: true,
                                    message: "Het invullen van een titel is verplicht",
                                },
                                minLength: {
                                    value: 8,
                                    message: "De titel moet minimaal 8 karakters lang zijn.",
                                },
                                maxLength: {
                                    value: 80,
                                    message: "De titel mag maximaal 80 tekens lang zijn.",
                                },
                            }}
                            register={register}
                            errors={errors}
                        />
                        <InputField
                            inputLabel="Subtitel"
                            inputType="text"
                            inputId="subtitle"
                            placeholder="Subtitel"
                            inputName="subtitle"
                            register={register}
                            validationRules={{
                                required: {
                                    value: true,
                                    message: "Het invullen van een subtitel is verplicht",
                                },
                                minLength: {
                                    value: 8,
                                    message: "De subtitel moet minimaal 8 karakters lang zijn.",
                                },
                            }}
                            errors={errors}
                        />
                        <InputField
                            inputLabel="Naam en achternaam"
                            inputType="text"
                            inputId="authorname"
                            placeholder="Naam en achternaam"
                            inputName="authorname"
                            validationRules={{
                                required: {
                                    value: true,
                                    message: "Het invullen van een naam is verplicht",
                                },
                                minLength: {
                                    value: 5,
                                    message: "De naam moet minimaal 5 karakters lang zijn.",
                                },
                            }}
                            register={register}
                            errors={errors}
                        />
                        <TextField
                            fieldName="blogcontent"
                            fieldId="blogcontent"
                            validationRules={{
                                required: {
                                    value: true,
                                    message: "Het invullen van een blogtekst is verplicht",
                                },
                                minLength: {
                                    value: 300,
                                    message: "De titel moet minimaal 300 karakters lang zijn.",
                                },
                                maxLength: {
                                    value: 2000,
                                    message: "De titel mag maximaal 2000 tekens lang zijn.",
                                },
                            }}
                            errors={errors}
                            register={register}
                            fieldLabel="Blogpost"
                        />
                        <button type="submit">Toevoegen</button>

                    </form>
                </div>
            </section>
        </main>
    );
}

export default NewPost;