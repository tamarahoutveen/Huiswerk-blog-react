import './NavigationHeader.css'
import logo from '../../assets/logo-medium.png'
import {NavLink} from 'react-router-dom'

function NavigationHeader() {

    return (
        <header className="main-header">
            <div className="inner-container">
                <nav>
                    <NavLink to="/" className="nav-logo"><img src={logo} alt="BlogVenture"/></NavLink>
                    <ul>
                        <li><NavLink to="/"
                                     className={({isActive}) => isActive === true ? 'active-link' : 'default-link'}>Home</NavLink>
                        </li>
                        <li><NavLink to="/blog"
                                     className={({isActive}) => isActive === true ? 'active-link' : 'default-link'}>Alle
                            posts</NavLink></li>
                        <li><NavLink to="/nieuwe-post"
                                     className={({isActive}) => isActive === true ? 'active-link' : 'default-link'}>Nieuwe
                            post maken</NavLink></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default NavigationHeader;