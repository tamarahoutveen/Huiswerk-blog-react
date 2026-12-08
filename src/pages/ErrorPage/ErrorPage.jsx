import './ErrorPage.css';
import {Link} from "react-router-dom";

function ErrorPage() {
    return (
        <main>
            <section className="main-content">
                <div className="inner-container">
                    <h1>Er is helaas iets misgegaan...</h1>
                    <p>Deze pagina bestaat niet meer of het adres klopt niet helemaal. Probeer het later opnieuw of ga terug naar het <Link to="/">begin</Link>.</p>
                </div>
            </section>
        </main>
    );
}
export default ErrorPage;