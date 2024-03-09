import { useState,useEffect } from "react";



const useFetch = (url) => {

    const [data, setData] = useState(null); 
    
    const [isLoading, setLoading] = useState(true);

    const [error, setError] = useState(null)
    

useEffect(() => {
        setTimeout(() =>{
            fetch(url)
                .then(res => {
                console.log(res)
                if (!res.ok){
                    throw Error('Could not fetch the data for that resource.')
                }
                return res.json();
                })
                .then((data) => {
                    console.log(data);
                    setData(data);
                    setLoading(false);
                    setError(null)
                })
                .catch((err) => {
                    setLoading(false);
                    setError(err.message);
                })
        },1000)
    }, [url]);
   
    return {data,isLoading,error}

}


export default useFetch;

//When we call somekind of hook it returns som values (ex:state data, state error)

//At the buttom of the useFetch function we are going to return some valuess

//We are going to return an object with three values inside the object. The return value can be anything you want, an array, string, boolean, in our case it is an object with three properties. (data, isLoading, and error).
//Because when we use this useFetch inside another file inthe future we want to be able to grab those properties from the hook 

// '  fetch('http://localhost:8000/blogs')' - For the endpoint or URL it should be passed in rather than be hard coded. 

//The solution to this is to pass in url as a parameter of the fetch function. "fetch(url)" and that will be what we fetch. This will be the endpoint and we need to pass it into useFetch whenever we call it in the future.

// This also means we need to add the url  as a dependency to useEffect. This means that whenever the url changes it's going to rerun this function to get the data for that endpoint. 

//custom hooks in react need to start with the word 'use', otherwise it wont work. (ex: useInsert))