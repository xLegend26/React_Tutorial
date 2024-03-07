//In order to use this useState hook we have to import it.
import { useState } from 'react'


const Home = () => {
    //let name = "mario";
    //we want to store this in some kind of value because atm we are not storing it just envoking the funtion.
    //We use const [] to grab two values that this hook returns to us. 
    const [name,setName] =  useState('mario');

    const [age,setAge] = useState(25);

    //The name itself changes. Seen in the console. It just doesn't update in the template. It doesn't render because the variable we created 'name' is non-reactive. Meaning react doesnt watch it for changes or react to it changing.
    //In order to make it work we have to make the value reactive. So when it changes React detects that and rerenders the template where we output that value. To do this we use a Hook and that hooks is called useSate.
    //Hook in react is a special type of function that does a certain job. You can tell a hook by its name because it start with the work use. So the useState hook gives us a way to make a reactive value and provides us a way to change that value whenever we want.    
    const handleClick = () => {
       setName('luigi');
       setAge(30);
    }


    return ( 
        <div className = 'home'>
            <h2>HomePage</h2>
            <p>{ name } is {age} years old</p>
            <button onClick={handleClick}>Click me</button>
        </div>
     );
}
 
export default Home;

//we do not envoke the function "handleClick()" instead we just want to reference it using just "handleClick"

//If we wanted to pass a paramerter to handleClick we could use () but it will launch the function. So instead we have to wrap the parameter into an annonymous function.
//EX:
//  button onClick={() => {
//      handleClickAgain('mario')
//  }}>Click me again!</button>
//
// We are not invoking the function right here we're just referencing it. So if we wanted to invoke the handleClickAgain(prop). It will not be envoked straight away because it is being wrapped by an anon function
// which isn't firing to begin with. So only now when we click the button it fires the function which invoke the other one which oupur the name.
//
//The even can also be written like this. All in one line.
//  button onClick={() => { handleClickAgain('mario')}>Click me again!</button>
//