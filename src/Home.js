import { useState, useEffect } from 'react'

import BlogList from './blog-list';


const Home = () => {
    

    const [blogs, setBlogs] = useState([
        {title: 'My new website', body:'lorem ipsum...', author: 'mario', id:1},
        {title: 'Welcome party', body:'lorem ipsum...', author: 'yoshi', id:2},
        {title: 'Web dev top tips', body:'lorem ipsum...', author: 'mario', id:3},
    ]); 
    
    // This is a new piece of state.

    const [name, setName] = useState('Mario');

    const handleDelete = (id) => {
        const newBlog = blogs.filter(blog => blog.id !== id);
        setBlogs(newBlog);

    }

    useEffect(() => {
        console.log("use effect ran");
        console.log(name)
    }, [name]);
    
    return ( 
        <div className = 'home'>
           <BlogList blogs= {blogs} title = "All Blogs!" handleDelete = {handleDelete}/>
           <button onClick={() => setName('Luigi')}>Change name</button>
           <p>{ name }</p>
        </div>
     );
}

export default Home;



//The useEffect hook is a way to run code on every render. That can be useful for many different reasons

//We pass as an argument, a function to the useEffect functions. 
//This is the function that is going to run after each rerender.

//One thing to be careful of is changing the state inside useEffect, because you could end up in a continuous loop of renders. 


//useEffect will fire a function after each render. That would happen once initially when to component first loads. But then after everytime the state changes and we rerender the template it will fire the funtion. 

//But you don't always want to run a function after every render. Maybe only certain renders, to do this we use a dependency array.

//A dependency array can be used in an effect hook as second argument. 

//useEffect(() => {
//    console.log("use effect ran");
//    console.log(blogs)
//}, []);


//An empty dependency array  is make sure that the hook only runs the function after the first initial render. There after if the state changes it wont run again. 


//useEffect(() => {
//    console.log("use effect ran");
//    console.log(blogs)
//}, [name]);

//If we wanted to run the funtion whenever a certain value changes. In our case this is 'name' hook piece. So the name becomes a dependency that we add into the dependency array. 
//Now useEffect is going to watch the 'name' value and if it changes it will run the function.   