import { useState } from 'react'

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

    return ( 
        <div className = 'home'>
           <BlogList blogs= {blogs} title = "All Blogs!" handleDelete = {handleDelete}/>
        </div>
     );
}

export default Home;



//We don not want to direct edit the blogs prop
//Instead we need to use handleDelete() in the home component to update the state. 

//Having the handleDelete defined in the home component allows us to pass it through as a prop.

//newBlogs will store the filtered array temporarily. 

// '===' is equivalent to '==' and '!==' is equivalent to not equal

//const newBlog = blogs.filter(blog => blog.id !== id) : this function will return a newlist of blogs. It does this by checking if the blocg matches the id if it doesnt it's added to the newBlog. If it does it is removed.