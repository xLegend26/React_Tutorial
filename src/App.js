//The styles in App.js if inputted into a component it will style the component and anything else that is being displayed on the page. So it doesn't really scope the style to a single component. 
import Navbar from './navbar';
import Home from './Home'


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

  // "<Navbar/> is a nested "
  return (
    <div className="App">
      <Navbar/>
      <div className='content'>
        <Home/>        
      </div>
    </div>
  );
}

export default App; 

//At the end we always export our component function. This is so we can use it in other files.
//A component in a nutshell is a function. We must always return something inside that function. Which is usually a JSX template.

//Another thing we can do with JSX is use the dynamic values as attribute values in element tags!

// "./" refers to the current directory (folder)