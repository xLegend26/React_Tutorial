import { useState, useEffect } from 'react'

import BlogList from './blog-list';


const Home = () => {
    

    const [blogs, setBlogs] = useState([
        {title: 'My new website', body:'lorem ipsum...', author: 'mario', id:1},
        {title: 'Welcome party', body:'lorem ipsum...', author: 'yoshi', id:2},
        {title: 'Web dev top tips', body:'lorem ipsum...', author: 'mario', id:3},
    ]); 

    const handleDelete = (id) => {
        const newBlog = blogs.filter(blog => blog.id !== id);
        setBlogs(newBlog);

    }

    useEffect(() => {
        console.log("use effect ran");
        console.log(blogs)
    });
    
    return ( 
        <div className = 'home'>
           <BlogList blogs= {blogs} title = "All Blogs!" handleDelete = {handleDelete}/>
        </div>
     );
}

export default Home;



//The useEffect hook is a way to run code on every render. That can be useful for many different reasons

//We pass as an argument, a function to the useEffect functions. 
//This is the function that is going to run after each rerender.

