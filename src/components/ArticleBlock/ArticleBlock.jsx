import './ArticleBlock.css'
import {Link} from "react-router-dom";

function ArticleBlock({ link, key, author, comments, shares, title }) {
    return (
        <article key={key} className="post">
            <Link to={link}><h3>{title}</h3></Link>
            <span className="post-author">Geschreven door: {author}</span>
            <span
                className="post-metadata">{comments} reacties - {shares} keer gedeeld</span>
        </article>
    )
}
export default ArticleBlock;