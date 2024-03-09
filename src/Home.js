import { useState, useEffect } from 'react'

import BlogList from './blog-list';


const Home = () => {
    

    const [blogs, setBlogs] = useState(null); 
    
    // This is a new piece of state.

    const [isLoading, setLoading] = useState(true);
    

    const handleDelete = (id) => {
        const newBlog = blogs.filter(blog => blog.id !== id);
        setBlogs(newBlog);

    }

    useEffect(() => {
        setTimeout(() =>{
            fetch('http://localhost:8000/blogs')
            .then(res => {
               return res.json();
            })
            .then((data) => {
                console.log(data);
                setBlogs(data);
                setLoading(false);
            })
        },1000)
    }, []);
    
    return ( 
        <div className = 'home'>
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

//"res.json();", this passes the json into a java script object for us. We then need to return the value.

// So to retrieve data it might seem complicated but its just two steps
//
// 1. Get the response object, use the json method on that 
// 2. Then add another .then() method whereby we get the data. 
//

{/*

We are using the setBlogs function on initial render. Where setBlogs is being passed in the data from the json file. We are taking that array of object and updating the blog state with that array.

useEffect(() => {
        fetch('http://localhost:8000/blogs')
        .then(res => {
           return res.json();
        })
        .then((data) => {
            console.log(data);
            setBlogs(data);
        })
    }, []);

*/}


{/*
    blogs && <BlogList blogs= {blogs} title = "All Blogs!" handleDelete = {handleDelete}/>

    This line of code fixes the error where the app is refrencing null on initial render.

    This line of code represents a bit of conditional templating. In react logical '&&' evaluates the left first, if it is false then it never even bothers with the right. 

    So since blogs initially is null it will read as false. It doesn't bother with the right bit of code. 

    The thing on the right is only going to ouput if the thing on the left is true. 
*/} 


//In a real world application do not use setTimeout() because you would just be making your user wait longer. 