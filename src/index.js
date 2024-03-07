import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';


//The App component is being rendered into the DOM by using the ReactDOM libray 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // React.StrictMode- React does addition check during devopment and gives warning to the console if there are any to report. 
  <React.StrictMode> 
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

