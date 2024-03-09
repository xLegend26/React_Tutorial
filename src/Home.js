import { useState, useEffect } from 'react'

import BlogList from './blog-list';


const Home = () => {
    

    const [blogs, setBlogs] = useState(null); 
    
    // This is a new piece of state.

    const [isLoading, setLoading] = useState(true);

    const [error, setError] = useState(null)
    

    const handleDelete = (id) => {
        const newBlog = blogs.filter(blog => blog.id !== id);
        setBlogs(newBlog);

    }

    useEffect(() => {
        setTimeout(() =>{
            fetch('http://localhost:8000/blogs')
                .then(res => {
                console.log(res)
                if (!res.ok){
                    throw Error('Could not fetch the data for that resource.')
                }
                return res.json();
                })
                .then((data) => {
                    console.log(data);
                    setBlogs(data);
                    setLoading(false);
                    setError(null)
                })
                .catch((err) => {
                    setLoading(false);
                    setError(err.message);
                })
        },1000)
    }, []);
    
    return ( 
        <div className = 'home'>

        {error && <div>{error}</div>}

          {isLoading && <div>Loading...</div>}
          { 
           blogs && <BlogList blogs= {blogs} title = "All Blogs!"/>
          } 
        </div>
     );
}

export default Home;



//The fetch request returns a promise and so we can add on a then method. 

//.then method needs a 'res' or response object. This res object isnt actually the data, its just a response object. In order to get the data we have to do something with that response obj.

// This is when we use the fetch api. 

{/*
 fetch('http://localhost:8000/blogs')
                .then(res => {
                return res.json();
                })
                .then((data) => {
                    console.log(data);
                    setBlogs(data);
                    setLoading(false);
                })
                .catch((e) => {
                    
                })
                },1000)
    }, []);
*/}

//The catch block catches any kind of network error and it will fire a function. we put the error inside the function as a parameter.

{/*
    if (!es.ok){

    !something check is something is NOT whatever it is.
                }
*/}