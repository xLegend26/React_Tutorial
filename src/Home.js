//Ultimately we are trying to build a mini-blog application so ideally we're going to have a list of blogs to output in the template. 
import { useState } from 'react'


const Home = () => {
    //create some state. An array is needed so we can destructure the two values. The inital value of this state is an array of blogs.

    const [blogs, setBlogs] = useState([
        {title: 'My new website', body:'lorem ipsum...', author: 'mario', id:1},
        {title: 'Welcome party', body:'lorem ipsum...', author: 'yoshi', id:2},
        {title: 'Web dev top tips', body:'lorem ipsum...', author: 'luigi', id:3},
    ]); 

    return ( 
        <div className = 'home'>
            {
                blogs.map((blog) =>(
                    <div className='blog-preview' key={blog.id}>
                        <h1>{ blog.title }</h1>
                        <p>Written by: {blog.author}</p>

                    </div>
                ))
            }
        </div>
     );
}
 
export default Home;

//We have to figure out a way to iterate through this array using somekind of JS in the template and out a bit of template for each one. So then it doesnt matter how many entries are in the array.
//The way we do this is using the map method in JS. Math method cycles through an array and can do something with each item in the array. What we want to do is return a bit if template for each item as we 
//itterate through each item.

//Inside the template we can output or write JS inside '{}'.

//blogs.map(()=>) - This fires a callback funciton for each item, whereby each time around we want to return a bit of JSX template. And that is going inside '()'

//When we output a list using the map method each root element in the template that we return MUST have a key property.
//This key prop is something React uses to keep track of each item in the DOM as it outputs it. 