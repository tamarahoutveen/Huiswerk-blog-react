import './NewPost.css'
import {useForm} from 'react-hook-form';
import InputField from "../../components/InputField/InputField.jsx";
import TextField from "../../components/TextField/TextField.jsx";
import Button from "../../components/Button/Button.jsx";
import {calculateReadTime, countWords} from "../../helpers/calculateReadTime.js";
import axios from "axios";
import {useState} from "react";
import {Link} from "react-router-dom";

function NewPost() {

    const {register, handleSubmit, formState: {errors}} = useForm({
        mode: "onChange",
    });

    const [submitState, setSubmitState] = useState({
        error: false,
        submitted: false,
        postId: "",
    });


    async function handleFormSubmit(data) {
        const wordCount = countWords(data.content);
        const readTime = calculateReadTime(wordCount);
        const created = new Date().toISOString();

        const blogPost = {
            ...data,
            readTime: readTime,
            created: created,
            comments: 0,
            shares: 0,
        }
        console.log("de volledige entry is:", blogPost);

        try{
            const response = await axios.post("https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts",
                blogPost,
                {
                    headers: {
                        'novi-education-project-id' : 'ced971f7-8bda-44be-99d9-491f9ca561c3',
                        'Content-Type' : 'application/json',
                    },
                });

            console.log(response.data.id);
            setSubmitState((prevState) => (
                {
                    ...prevState,
                    postId: '/post/'+response.data.id,
                    submitted: true,
                    error: false
                }
            ));
        }
        catch(error){
            console.log(error);
            setSubmitState((prevState) => ({
            ...prevState,
                    error: true,
                    submitted: false,
            }));
        }
    }


    return (
        <main>
            <section className="main-content">
                <div className="inner-container">
                    <h1>Post toevoegen</h1>

                    {submitState.submitted ? (
                        <p>De blogpost is succesvol toegevoegd. Je kunt deze <Link to={submitState.postId}>hier</Link> bekijken</p>
                    ) : (
                    <form onSubmit={handleSubmit(handleFormSubmit)} noValidate className="blog-form">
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
                            inputId="author"
                            placeholder="Naam en achternaam"
                            inputName="author"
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
                            fieldName="content"
                            fieldId="content"
                            validationRules={{
                                required: {
                                    value: true,
                                    message: "Het invullen van een blogtekst is verplicht",
                                },
                                minLength: {
                                    value: 300,
                                    message: "De blog moet minimaal 300 karakters lang zijn.",
                                },
                                maxLength: {
                                    value: 2000,
                                    message: "De blog mag maximaal 2000 tekens lang zijn.",
                                },
                            }}
                            errors={errors}
                            register={register}
                            fieldLabel="Blogpost"
                        />
                        <Button
                            label="Toevoegen"
                            type="submit"
                            onClick={()=> {}}
                            />

                    </form>
                    )}
                    {submitState.error && (
                        <p className="error-message">
                            Er ging iets mis bij het plaatsen van je post. Probeer het opnieuw.
                        </p>
                    )}
                </div>
            </section>
        </main>
    );
}

export default NewPost;