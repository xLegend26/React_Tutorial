import { useParams } from "react-router-dom/cjs/react-router-dom.min";

const BlogDetails = () => {

    //in order to pass data to a route param we use a hook.

    //What this does is let us grab parameters or route params from the route. All we need to do is destruture which ever route params we want. 
    // destructure {something}
    const {id} = useParams();
    
    return ( 
        <div className="blog-details">
            <h2>Blog Details - {id}</h2>
        </div>
     );
}
 
export default BlogDetails
