
import { Link } from 'react-router-dom/cjs/react-router-dom.min';


const Navbar = () => {
    //adding some inline styling
    return (  
        <div className = 'navbar'>
            <h1>The Dojo Blog</h1>
            <div className = 'links'>
                <Link to= '/'>Home</Link>
                <Link to= '/create'>New Blog</Link>
            </div>
        </div>
    );
}
 
export default Navbar;


//If we want react to handle the routing within the browser and to intercept those request for new pages we need to replace the <a> anchor tags into with a <link>.

//A link component doesnt have a href property like an anchor tag instead it uses 'to'

//SO at the end of the day when react renders this to the browser. There will still be anchor tags. 

//Built into the link tags is a special functionality, and that is for react router to have the ability to prevent that request to the server. 
//And instead just looks at the url or the path that we are going to. And then it matches that against one of our routes and it tries to inject and it tries to inject whatever content we need. 
//We dont really need the server to resend the HTML page.

//