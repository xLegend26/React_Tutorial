import useFetch from "./useFetch";
import { useParams } from "react-router-dom";


const BlogDetails = () => {

    //in order to pass data to a route param we use a hook.

    //What this does is let us grab parameters or route params from the route. All we need to do is destruture which ever route params we want. 
    // destructure {something}
    const {id} = useParams();
    const {data:blog,error,isLoading} = useFetch('http://localhost:8000/blogs/' + id);

    //What we can do is use the id to fetch the blog with the matching id. for now we are outputting to the template. 
    //We have this available for us to do a fetch request for that blog. 

    return ( 
        <div className="blog-details">
            
        { isLoading && <div>Loading...</div>}
        { error && <div> {error} </div>}
        {blog && (
            <article>
                <h2> {blog.title} </h2>
                <p>Written by: {blog.author}</p>
                <div> {blog.body} </div>
            </article>
            )}
        </div>
     );
}
 
export default BlogDetails
