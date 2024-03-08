//components are not in camelCase.

const BlogList = ({blogs, title}) => {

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

                </div>
                )) 
            }
        </div>
    );
}
 
export default BlogList;


//blogs is not defined- is telling us that in the blog-list component we're trying to map throught the array of blogs. We using data but the component doesnt know what blogs is. WE can't just  use any data in another component where its defined because it cant reach it. 
//There are a couple of different way to handle this, you can either move the data in this case 'blog' form the home component  to the blog-list component.
//Another way to handle a case like this is to use props, whereby we pass this data from this home component into the BlogList component.
//Props are useful for three reasons:
//1. It gonna make our BlogList component more reusable 
//2. It allows us to still use this data in the home component later on if I need it int he future.
//3. It allows us to use props

//Props are a way to pass data from one component,A parent component to a child component. 

//The way we use this is by allowing the BlogList component to recieve the data via the PROPS OBJECT in the arrow function

//An easier way to work with props is to destructure the props directly inside the paranthesis.
// EX:const BlogList = (props) => {

// EX: const BlogList = (blog, title)