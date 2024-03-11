import Navbar from './navbar';
import Home from './Home'
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Create from './Create';
import BlogDetails from './BlogDetails';
import NotFound from './NotFound';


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
       
          <Navbar/>
        <div className='content'>
          <Switch>
            <Route exact path = "/">
                <Home/>
            </Route>
            <Route path = "/create">
                <Create/>
            </Route>
            {/* To make a route parameter, a changeable part, because it can't be hardcoded an id. Because the id is going to change. For this we use  a "/(something)/:(soemthing)" */}
            <Route path = "/blogs/:id">
                <BlogDetails></BlogDetails>
            </Route>
            <Route path = "*">
              {/* What path= '*' means is catch any other route.*/}
                <NotFound/>
            </Route>
          </Switch>     
        </div>
      </div>
    </Router>
   
  );
}

export default App; 

//When we click on the links to the different routes it's still currently sending a fresh request to the server for a new page. We get the same HTML page the same time
//and then react is injecting the correct content, but we did say that react router can intercept those requests and just handle the content changes in the broswser instead.
//But to do it we need to use a special link tag.