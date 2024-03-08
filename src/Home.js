import { useState } from 'react'

import BlogList from './blog-list';


const Home = () => {
    

    const [blogs, setBlogs] = useState([
        {title: 'My new website', body:'lorem ipsum...', author: 'mario', id:1},
        {title: 'Welcome party', body:'lorem ipsum...', author: 'yoshi', id:2},
        {title: 'Web dev top tips', body:'lorem ipsum...', author: 'mario', id:3},
    ]); 

    return ( 
        <div className = 'home'>
           <BlogList blogs= {blogs} title = "All Blogs!"></BlogList>
           <BlogList blogs= {blogs.filter((blog) => blog.author === 'mario')} title = "Mario's Blogs"></BlogList>
        </div>
     );
}

export default Home;


//to only show mario's blogs you can use the filter() method

//The filter method fires a callback function for each item in the array. If we return true it keeps it in the array, else it filters it out of the array. It returns a new array with only the items
//that we don't filter oout of it included. Were passing that data in as a prop.
