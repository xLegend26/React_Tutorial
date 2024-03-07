import './App.css';

function App() {
  const title = 'Welcome to the new blog';

  const likes = 50;

  const person = {
    name:'Yoshi',
    age: 30
  }

  const link = "https://www.google.com"
  //If we wanted to output this value into the template all we have to do is use '{}' and the variable name. When using '{}' React knows we want to output a dynamic output or variable
  //The only two data types that wont output as a dynamic variable are: booleans and objects

  return (
    <div className="App">
      <div className='content'>
        <h1>{title}</h1>
        <p>Liked {likes} times.</p>

        {/*<p>{person}</p>*/}

        <p>{10}</p>
        <p>{"Hello, ninjas"}</p>
        <p>{[1,2,3,4,5]}</p>
        <p>{Math.random()* 10 }</p>

        {/*<a href = "https://www.google.com">Google Site</a>*/} 
        <a href = {link} >Google Site</a>
        {/*in JSX the 'a' element's attribute "google.com" could be written as a dynamic value*/}
      </div>
    </div>
  );
}

export default App; 

//At the end we always export our component function. This is so we can use it in other files.
//A component in a nutshell is a function. We must always return something inside that function. Which is usually a JSX template.

//Another thing we can do with JSX is use the dynamic values as attribute values in element tags!

