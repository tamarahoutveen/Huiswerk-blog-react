import './MainFooter.css'

function MainFooter() {

    const currentYear = new Date().getFullYear()

    return (
        <footer className="main-footer">
            Blogventure &copy; {currentYear} - ontwikkeld voor NOVI Hogeschool
        </footer>
    );
}
export default MainFooter;