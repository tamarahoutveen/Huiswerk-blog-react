import './BlogOverview.css';
//import axios from 'axios';
import blogposts from '../../constants/data.json';
import {useState} from "react";
import ArticleBlock from "../../components/ArticleBlock/ArticleBlock.jsx";

function BlogOverview() {

    const [posts, setPosts] = useState({
        data: blogposts,
        error: false,
        loading: false,
    });

    return (
        <main>
            <section className="main-content">
                <div className="inner-container">
                    <h1>Bekijk alle {posts.data.length !== 0 && posts.data.length} posts op het platform</h1>

                    {posts.data.length !== 0 &&
                        <div className="posts-container">
                            { posts.data.map((post) => (
                                <ArticleBlock
                                    key={post.id}
                                    link={'/post/' + post.id}
                                    title = {post.title}
                                    author = {post.author}
                                    comments = {post.comments}
                                    shares = {post.shares}

                                    />
                            ))}
                        </div>
                    }

                    {posts.error && <p>Er is helaas wat misgegaan.</p>}

                </div>
            </section>
        </main>
    );
}

export default BlogOverview;