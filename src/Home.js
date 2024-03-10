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



//In most website you create it will have multiple pages, the way we do this is by using the react router. 


//On the home page we want to add links to the blog-containers.

