import './Home.css'
import billboard from '../../assets/billboard.jpg';

function Home() {

    return (
        <main>
            <section className="home-content">
                <div className="inner-container">
                    <h1>Bij Blogventure geloven we in de kracht van woorden*</h1>
                    <img src={billboard} alt="billboard" className="billboard-home" />
                    <p>*En in billboards.Die zijn niet te missen namelijk!</p>
                </div>
            </section>
        </main>
        );
}

export default Home;