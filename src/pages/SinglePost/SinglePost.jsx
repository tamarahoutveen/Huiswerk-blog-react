import './SinglePost.css'
import {NavLink, useParams, useNavigate} from "react-router-dom";
//import post from "../../constants/data.json";
import axios from 'axios';
import {useEffect, useState} from "react";
import Button from "../../components/Button/Button.jsx";

function SinglePost() {
    const {postId} = useParams();
    const navigate = useNavigate();
    const [postData, setPostData] = useState({
        data: {},
        error: false,
        loading: false,
    });

    async function deletePost() {
        console.log("hier de post verwijderen");
        try{
            const url = 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/' + postData.data.id;
            const response = await axios.delete(url, {
                headers: {
                    'novi-education-project-id' : 'ced971f7-8bda-44be-99d9-491f9ca561c3'
                }
            });
            console.log("blog verwijderd" + response);
        }
        catch(err){
            console.log(err);
        }
        finally {
            navigate("/blog");
        }
    }

    async function loadPostContent(id) {
        setPostData((prevState) => ({
            ...prevState,
            loading: true,
            error: false,
        }));

        try {
            const url = 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/' + id;
            const response = await axios.get(url, {
                headers: {
                    'novi-education-project-id': 'ced971f7-8bda-44be-99d9-491f9ca561c3',
                }
            });

            //console.log(response.data);

            setPostData((prevState) => ({
                ...prevState,
                data: response.data,
                error: false,
            }));

        } catch (e) {
            setPostData((prevState) => ({
                ...prevState,
                error: true,
                loading: false,
            }));
        } finally {
            setPostData((prevState) => ({
                ...prevState,
                loading: false,
            }));
        }
    }

    useEffect(() => {
            if (postId) {
                loadPostContent(postId);
            }
        },
        [postId]);

    function formatDate(dateInput) {
        if (!dateInput) return "";
        const date = new Date(dateInput);
        if (Number.isNaN(date.getTime())) return "";
        return new Intl.DateTimeFormat("nl-NL", {
            day: "numeric",
            month: "long",
            year: "numeric",
        }).format(date);
    }

    return (
        <main className="single-post">
            <section className="main-content">
                <div className="inner-container">
                    {postData.loading && <p>Blogpost wordt geladen...</p>}
                        {postData.error && (
                            <article>
                                <h1>Er is iets misgegaan!</h1>
                                <p>Er is helaas wat misgegaan. Probeer de pagina opnieuw te laden.</p>
                            </article>
                        )}
                    {Object.keys(postData.data).length > 0 && (
                    <article>
                        <header>
                            <h1>{postData.data?.title}</h1>
                           <span className="subtitle">{postData.data?.subtitle}</span>
                            <span className="metadata">
                                Geschreven door {postData.data.author} op {formatDate(postData.data.created)}
                            </span>
                            <span className="readtime">&#128336; {postData.data?.readTime} minuten lezen</span>
                        </header>

                        <p> {postData.data.content} </p>


                        <footer>
                            <span className="footer-data">
                                {postData.data?.comments} reacties - {postData.data.shares} keer gedeeld
                            </span>
                            <NavLink to="/blog" className="back-link">&#8592; Terug naar de overzichtspagina</NavLink>

                            <Button
                                label="Post verwijderen"
                                type="button"
                                onClick={() => deletePost()}
                                />
                        </footer>
                    </article>
                    )}
                </div>
            </section>
        </main>
    );
}

export default SinglePost;