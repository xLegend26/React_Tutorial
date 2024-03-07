const Navbar = () => {
    //adding some inline styling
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

// with the embedded style on the new blog <a> element. the "{{}}", represents a dynamic values holding a object. In this object we use key/value pair, where the key is the CSS property and the value being what follows.

//                <a href = '/create' style= {{
                        //color:'white',
                        //backgroundColor: '#f1356d',
                        //borderRadius: '8px'
//                  }}>New Blog</a>