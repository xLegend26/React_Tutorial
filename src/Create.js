import { useState } from "react";
import { useHistory } from "react-router-dom";

const Create = () => {


    //We need a state for title. It's initial value is an empty string
    const [title,setTitle] = useState('');
    const [body,setBody] = useState('');
    const [author,setAuthor] = useState('mario');
    const [isLoading,setIsLoading] = useState(false);
    const history = useHistory();

    //Here we now have a history object which has several methods we can use to either go back through history or go fowards to history. But mainly redirect our user.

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
            {/* history.go(-1); will redirect the user back to the page before they went into the create component. */}
            //Instead we want to redirect the user to the home page. So we take the history object and use the push method.
            history.push('/');
        })

        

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

//The useHistory hook allows us to go back an fowards through the history much like the back and forth buttons on the browsers.