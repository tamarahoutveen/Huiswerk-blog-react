import './BlogOverview.css';
//import axios from 'axios';
import {Link} from 'react-router-dom';
import blogposts from '../../constants/data.json';
import {useState} from "react";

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
                            <article key={post.id} className="post">
                                <Link to={'/post/' + post.id}><h3>{post.title}</h3></Link>
                                <span className="post-author"> ({post.author})</span>
                                <span
                                    className="post-metadata">{post.comments} reacties - {post.shares} keer gedeeld</span>
                            </article>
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