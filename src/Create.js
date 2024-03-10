import { useState } from "react";

const Create = () => {


    //We need a state for title. It's initial value is an empty string
    const [title,setTitle] = useState('');
    const [body,setBody] = useState('');
    const [author,setAuthor] = useState('mario')


    const handleSubmit = (e) => {

        //First thing we need to do in this function is to prevent the default action (by default buttons will refresh the page)
        e.preventDefault();

        //Next up we need to create a blog object. (title,body, and author);

        const blog = {title,body,author}

        console.log(blog);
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
                <button>Add Blog</button>
            </form>
         
        </div>
      );
}
 
export default Create;



//Controlled inputs are basically a way in react of setting up input field in forms. So that we can track their value.

//If we for example if we had a text input field, a user can type into it, and we can store that value of what they typed in some kind of state.

//We can also make it so that if the state changes that in turn updates the value we see in the input field. We are keeping the inpur field and out state in sync with each other.