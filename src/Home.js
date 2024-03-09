import { useState, useEffect } from 'react'
import BlogList from './blog-list';
import useFetch from './useFetch';


const Home = () => {
    
    const {data:blogs, isLoading, error} = useFetch('http://localhost:8000/blogs')

    
    return ( 
        <div className = 'home'>

        {error && <div>{error}</div>}

          {isLoading && <div>Loading...</div>}
          { 
           blogs && <BlogList blogs= {blogs} title = "All Blogs!"/>
          } 
        </div>
     );
}

export default Home;



//Making customs hooks would allow us to rip the logic out of this component and put it into its own file and import it into this component and any other component that needs it. 

//When we externalize the logic into it's own  file we're creating something called a custom hooks. 


//We's be creating a custom hook with  a specific ability too to fetch data.
