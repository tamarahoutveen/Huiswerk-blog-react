import './BlogOverview.css';
import axios from 'axios';
//import blogposts from '../../constants/data.json';
import {useEffect, useState} from "react";
import ArticleBlock from "../../components/ArticleBlock/ArticleBlock.jsx";

function BlogOverview() {

    const [posts, setPosts] = useState({
        data: [],
        error: false,
        loading: false,
    });

    async function loadPosts() {
        setPosts((prevState) => ({
            ...prevState,
            loading: true,
            error: false,
        }));
        try {
            const response = await axios.get('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts',
                {
                    headers: {
                        'novi-education-project-id': 'ced971f7-8bda-44be-99d9-491f9ca561c3',
                    }
                });

            //console.log(response.data);

            setPosts((prevState) => ({
                ...prevState,
                data: response.data,
            }));

        } catch (error) {
            //console.log("een error, namelijk"+ error);
            setPosts((prevState) => ({
                ...prevState,
                loading: false,
                error: true,
            }));

        } finally {
            setPosts((prevState) => ({
                ...prevState,
                loading: false,
            }));
            //console.log("hij is klaar met laden!");
            //console.log(posts);
        }
    }

    useEffect(() => {
            loadPosts();
        },
        []);

    return (
        <main>
            <section className="main-content">
                <div className="inner-container">
                    <h1>Bekijk alle {posts.data.length !== 0 && posts.data.length} posts op het platform</h1>

                    {posts?.error && <p>Er is helaas wat misgegaan.</p>}
                    {posts?.loading && <p>De blogs worden nog geladen.</p>}

                    {posts.data.length !== 0 &&
                        <div className="posts-container">
                            {posts.data.map((post) => (
                                <ArticleBlock
                                    key={post.id}
                                    link={'/post/' + post.id}
                                    title={post.title}
                                    author={post.author}
                                    comments={post.comments}
                                    shares={post.shares}

                                />
                            ))}
                        </div>
                    }



                </div>
            </section>
        </main>
    );
}

export default BlogOverview;