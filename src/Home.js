//Ultimately we are trying to build a mini-blog application so ideally we're going to have a list of blogs to output in the template. 
import { useState } from 'react'

import BlogList from './blog-list';

//Homeis parent component
const Home = () => {
    //create some state. An array is needed so we can destructure the two values. The inital value of this state is an array of blogs.

    const [blogs, setBlogs] = useState([
        {title: 'My new website', body:'lorem ipsum...', author: 'mario', id:1},
        {title: 'Welcome party', body:'lorem ipsum...', author: 'yoshi', id:2},
        {title: 'Web dev top tips', body:'lorem ipsum...', author: 'luigi', id:3},
    ]); 

    return ( 
        <div className = 'home'>
           <BlogList blogs= {blogs} title = "All Blogs!"></BlogList>
        </div>
     );
}
 //BlogList is a child component of Home.
export default Home;

//On a real blog website you might have the list of blogs in various places on your website. (EX:Home, Search, Category pages)

//All these pages will use the same logic essentially where your iterating through the array of blogs.

//Blog list would be a component that would be used over and over again. We're going to create a 'blog-list' component and this can be reusable. We're going to see later on how to pass IN DIFFERENT data. 
//We will do this in the form of props. 


//Props are a way to pass data from one component,A parent component to a child component. 

//The way we use this is by: <BlogList blogs= {blogs}></BlogList>. <BlogList> is using a property blogs which is using a dynamic value which is refering to blog array.
//blogs= {blogs} is a prop
