import axios from 'axios'

axios.get('https://jsonplaceholder.typicode.com/todos/1')
.then((response) => 
{
    console.log(response.data)
})


// // fetching data using fetch api
// fetch('https://jsonplaceholder.typicode.com/todos/1')
//   .then((response) => response.json())
//   .then((json) => console.log(json))

// fetching data using axios 



// fetch('https://jsonplaceholder.typicode.com/todos/1').then((response) => response.json()).then((json) => console.log(json))