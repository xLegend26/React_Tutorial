import { cleanup } from "@testing-library/react";
import { useState,useEffect } from "react";



const useFetch = (url) => {

    const [data, setData] = useState(null); 
    
    const [isLoading, setLoading] = useState(true);

    const [error, setError] = useState(null)
    

useEffect(() => {  

    const abortConst = new AbortController();
    //with this AbortController we can associate it with a specific fetch request. And then once we associated it with a fetch, we can use that AC to stop the fetch.

//The way we associate it with a fetch is by adding a second argument to fetch. Now we are associate that abort controller with this fetch. We can use this now to stop this fetch
    setTimeout(() => {
            fetch(url,{signal:abortConst.signal})
            .then(res => {
        console.log(res)
            if (!res.ok){
                throw Error('Could not fetch the data for that resource.')
            }
            return res.json();
            })
            .then((data) => {
                console.log(data)
                setData(data);
                setLoading(false);
                setError(null)
            })
            .catch((err) => {

                if(err === 'AbortError'){
                    console.log('fetch aborted');
                }
                else {
                    setLoading(false);
                    setError(err.message);
                }

        })
    },1000 );

    return () => abortConst.abort();

   },[url])
    return {data,isLoading,error}

}


export default useFetch;

//We want to run a cleanup function when the component that uses this hook (useFetch) and the useEffect unmounts.

//We want to stop the point where the cleanup fucntion launches, we want to stop the fetch that is going on in the background so that we dont try to update the state

//For this we use an abort controller. 