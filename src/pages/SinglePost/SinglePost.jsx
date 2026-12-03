import './SinglePost.css'
import {NavLink, useParams} from "react-router-dom";
import post from "../../constants/data.json";

function SinglePost() {
    const {postId} = useParams();

    const foundPost = post.find((item) => item.id === Number(postId));

    const formattedDate = new Intl.DateTimeFormat("nl-NL", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(foundPost.created));

    if (!foundPost) {
        return (
            <main className="single-post">
                <section className="main-content">
                    <div className="inner-container">
                        <h1>Er is helaas iets misgegaan...</h1>
                        <p>We konden deze blogpost niet vinden.</p>
                    </div>
                </section>
            </main>
        );
    }

    return (
        <main className="single-post">
            <section className="main-content">
                <div className="inner-container">
                    <article>
                        <header>
                            <h1>{foundPost.title}</h1>
                            <span className="subtitle">{foundPost.subtitle}</span>
                            <span className="metadata">Geschreven door {foundPost.author} op {formattedDate}</span>
                            <span className="readtime">&#128336; {foundPost.readTime} minuten lezen</span>
                        </header>
                        <p>
                            {foundPost.content}
                        </p>
                        <footer>
                            <span className="footer-data">
                                {foundPost.comments} reacties - {foundPost.shares} keer gedeeld
                            </span>
                            <NavLink to="/blog" className="back-link">&#8592; Terug naar de overzichtspagina</NavLink>
                        </footer>

                    </article>
                </div>
            </section>
        </main>
    );
}

export default SinglePost;