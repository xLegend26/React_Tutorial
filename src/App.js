import Navbar from './navbar';
import Home from './Home'
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';


function App() {
  const title = 'Welcome to the new blog';

  const likes = 50;

  const person = {
    name:'Yoshi',
    age: 30
  }

  const link = "https://www.google.com"

  return (
    <Router>
      <div className="App">
        {/* The navbar will always show because it is not inside the switch statement */}
          <Navbar/>
        <div className='content'>
          <Switch>
            {/* The path is basically the route. So for the homepage it would be '/'. If we were doing an about page it would be '/about', a contact page '/contact' */}
            <Route path = "/">
              {/* What were saying here is show the home component right here inside the 'content div when we visit just '/'.  */}
                <Home/>
            </Route>
          </Switch>     
        </div>
      </div>
    </Router>
   
  );
}

export default App; 

//Importing the router we need to surround our entire application within the router component. This means we can use the router within the entire application, all components that are nested within the App component
//have access to the Router.

//The next step is to decide where we want our page content to go when we go to different pages. In our case we want it to go in the div with the class of 'content'

//This Switch component makes sure that only one route shows at any one time.

//All of our routes go inside this switch component. What we do is create a route for each page we have using this route component we imported. For now we onny have one page bu late iteration will have more. 