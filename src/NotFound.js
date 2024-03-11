import { Link } from "react-router-dom/cjs/react-router-dom.min";

const NotFound = () => {
    return (  
        <div className="not-found">
            <h2>Sorry</h2>
            <p>That page cannot be found</p>
            <Link to= '/'>back to Homepage...</Link>
        </div>
    );
}
 
export default NotFound


//So this is the not found component. All we have to do now is set it up so that if anyone goes to 