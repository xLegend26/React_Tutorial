//components are not in camelCase.

import { Link } from "react-router-dom";

const BlogList = ({blogs, title,}) => {

   // const blogs = props.blogs;
   //const title = props.title

    return (  
        <div className="blog-list">
            <h2>{title}</h2>
            {
               blogs.map((blog) =>(
                
                <div className='blog-preview' key={blog.id}>

                    {/*We don't want to hard quote it in quote so instead we use {``}, meaning we want to use some kind of JS in here to ouput the string. and we're goiong to use a 
                    template string and that means we can output variables inside it. This is a JS feature.        
                    
                    For a template string you need ${``}
*/}
                    <Link to={`/blogs/${blog.id}`} >
                    <h1>{ blog.title }</h1>
                    <p>Written by: {blog.author}</p>
                    </Link>
                </div>
                )) 
            }
        </div>
    );
}
 
export default BlogList;





//{()=>} This is an anonymous function

//We wrap the custom function in an anonymous function so that we can pass an argument in to our custom function.