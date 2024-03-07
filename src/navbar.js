const Navbar = () => {
    return (  
        <div className = 'navbar'>
            <h1>The Dojo Blog</h1>
            <div className = 'links'>
                <a href = '/'>Home</a>
                <a href = '/create'>New Blog</a>
            </div>
        </div>
    );
}
 
export default Navbar;


//stateless functional component (sfc) - all you need to do is give it a name.

//Arrow fuynction are usually used for components

// "/create will create a new blog "