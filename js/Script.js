
let get_started = document.getElementById('get_started');
let home = document.getElementById('home');
let search = document.getElementById('search');
const back = document.getElementById('back');
const city = document.getElementById('city');
const weather = document.querySelector('.weather');
const errors = document.getElementById('error');

async function handleApi(val) {
    const endpoint = `https://api.weatherapi.com/v1/current.json?key=${API_Key}&q=${val}`;
    try {
        let resp = await fetch(endpoint);
        const data = await resp.json();
        weather.innerHTML = `
                          <div class="flex flex-col justify-center items-center pb-[20px]">
                                <h1 class="text-2xl font-[700]">${data.location.name}</h1>
                                <h1 class="text-l text-blue-900">${data.location.region}</h1>
                                <h1 class="text-l text-blue-900">${data.location.country}</h1>
                           </div>
                           <div class="flex flex-col w-[100%] py-[20px] px-[10px] rounded-xl bg-blue-500 m-auto text-white justify-center items-center" >
                              <div class="flex gap-[20px]">
                                    <img class="w-[50%] " src="${data.current.condition.icon}"/>  
                                     <h1 class="text-6xl font-[700]">${data.current.temp_c}°C</h1>
                              </div>
                             <div class="">
                               <h2 class="text-3xl font-[500] uppercase">${data.current.condition.text}</h2>
                             </div>
                          </div>
                           
                              <div class="flex gap-[40px] py-[20px] px-[30px]">
                               <div>
                                    <h2 class="text-[13px] font-[400]">Humidity</h2>
                                    <h2 class="text-[25px] font-[500]">${data.current.humidity}%</h2>
                               </div>
                               <div>
                                   <h2 class="text-[13px] font-[400]">wind</h2>
                                   <h2 class="text-[25px] font-[500]">${data.current.wind_kph}kph</h2>
                               </div>
                              </div> 
                         </div>
                             `


    } catch (error) {
        errors.innerHTML = 'Please Enter Valid City Name';
         
    }


}

city.addEventListener('keydown', (e) => {

    if (e.key === 'Enter') {
        if (city.value === '') {
            errors.innerHTML = "Enter City Name";
        } else {

            const val = city.value.trim();
            console.log(val);
            handleApi(val);
            errors.innerHTML = "";
        }
    }


})


get_started.addEventListener('click', () => {
    home.style.display = 'none';
    search.style.display = 'flex'
})

back.addEventListener('click', () => {
    home.style.display = 'flex';
    search.style.display = 'none'
})
