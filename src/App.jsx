import './App.css'
import {Routes, Route} from 'react-router-dom'
import Home from "./pages/Home/Home.jsx";
import BlogOverview from "./pages/BlogOverview/BlogOverview.jsx";
import SinglePost from "./pages/SinglePost/SinglePost.jsx";
import ErrorPage from "./pages/ErrorPage/ErrorPage.jsx";
import NavigationHeader from "./components/NavigationHeader/NavigationHeader.jsx";
import NewPost from "./pages/NewPost/NewPost.jsx";
import MainFooter from "./components/MainFooter/MainFooter.jsx";

function App() {
    return (
        <>
            <NavigationHeader />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/blog" element={<BlogOverview/>}/>
                <Route path="/post/:postId" element={<SinglePost/>}/>
                <Route path="/nieuwe-post" element={<NewPost/>}/>
                <Route path="*" element={<ErrorPage/>}/>
            </Routes>
            <MainFooter />
        </>
    )
}

export default App
