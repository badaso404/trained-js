// const req = new XMLHttpRequest();
// let data;

// req.onload = function(){
//     data = JSON.parse(this.responseText);
//     console.log(data);
// }

// req.onerror = function(){
//     console.log('error', this);
// };

// req.open ('GET', 'https://swapi.info/api/planets/1', true);
// req.setRequestHeader('Accept', 'application/json');
// req.send()





// fetch('https://swapi.info/api/planets/1')
//     .then((res) => {
//         if(!res.ok){
//             throw error ('could not fetch the data for that resource')
//         }
//         return res.json();
//     })

//     .then ((data) => {
//         console.log('json 1', data)
//     })

//     .catch((err)=> {
//         console.log('error', err)
//     })





// const responseData = async ()=> {
//     try {
//         const res = await fetch('https://swapi.info/api/planets/1')
//         const data = await res.json()
//         console.log (data)
//     } catch(err) {
//         console.log('error', err)
//     }
// }
// responseData()
