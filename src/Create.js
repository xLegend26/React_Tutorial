import { useState } from "react";

const Create = () => {


    //We need a state for title. It's initial value is an empty string
    const [title,setTitle] = useState('');
    const [body,setBody] = useState('');
    const [author,setAuthor] = useState('mario');
    const [isLoading,setIsLoading] = useState(false);


    const handleSubmit = (e) => {

        //First thing we need to do in this function is to prevent the default action (by default buttons will refresh the page)
        e.preventDefault();
        //Next up we need to create a blog object. (title,body, and author);

        const blog = {title,body,author}

        setIsLoading(true);

        fetch('http://localhost:8000/blogs',{
            method: 'POST',
            headers: {"Content-Type":"application/json"},
            body:JSON.stringify(blog)
        }).then(() => {
            console.log('New Blog added!');
            setIsLoading(false);
        })


        //We going to make a fetch request using the fetch API. We then need to add in a second argument, this is where we tack on the data. But also define the type of request we're sending, the method if you like.
        //A headers prop that is so we can see the content type that is being sent. 
        //Body is the actual data we're sending with this request. And that data is the blog obj.

        //First we have to turn the objet in to a JSON string. 
        // "JSON.stringify()" the JSON objects method stringify and we pass in the object we want to turn into a JSON string.

         //The fetch function is async and it returns a promise we can tack on a .then method


        //When we're using JSON server we dont have to give it an id property because later, when we make a POST request JSON's server will automatically add a unique ID for us. 
    }

    return (
        <div className="create">
            <h2>Add new Blog</h2>
            <form onSubmit={handleSubmit}>
                <label>Blog Title:</label>
                <input 
                type="text"
                value = {title}
                //'e' is the event object. The taget is this input element and the value is whatever were trying to type into it. 
                onChange={(e) => setTitle(e.target.value)}
                />
                      <label>Blog Body</label>
                <textarea
                    required
                    value={ body }
                    onChange={(e) => setBody(e.target.value)}
                ></textarea>
                <label>Blog Author</label>
                <select
                value = {author}
                onChange={(e) => setAuthor(e.target.value)}
                >
                    <option value= 'mario'>Mario</option>
                    <option value= 'Luigi'>Luigi</option>
                </select>
                {!isLoading && <button>Add Blog</button>}
                {isLoading && <button disabled>Adding Blog...</button>}
            </form>
         
        </div>
      );
}
 
export default Create;



//Controlled inputs are basically a way in react of setting up input field in forms. So that we can track their value.

//If we for example if we had a text input field, a user can type into it, and we can store that value of what they typed in some kind of state.

//We can also make it so that if the state changes that in turn updates the value we see in the input field. We are keeping the inpur field and out state in sync with each other.


//We would also like to add a loading state when we add the blog. and it says in the button somthing like loading. 