//components are not in camelCase.

const BlogList = ({blogs, title, handleDelete}) => {

   // const blogs = props.blogs;
   //const title = props.title

    return (  
        <div className="blog-list">
            <h2>{title}</h2>
            {
               blogs.map((blog) =>(
                <div className='blog-preview' key={blog.id}>
                    <h1>{ blog.title }</h1>
                    <p>Written by: {blog.author}</p>
                    <button onClick={() => handleDelete(blog.id)}>Delete Blog</button>

                </div>
                )) 
            }
        </div>
    );
}
 
export default BlogList;



//{()=>} This is an anonymous function

//We wrap the custom function in an anonymous function so that we can pass an argument in to our custom function.