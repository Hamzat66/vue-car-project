import Vuex from 'vuex';


export default new Vuex.Store({
    state: {
        cars: [  {
            brand: "Toyota",
            model: "Camry",
            year: 2023,
            price: 28000,
            color: "white",
            image:"https://piksp.ru/img/models/big/camry-1.png",
          },
          {
            brand: "BMW",
            model: "X5",
            year: 2022,
            price: 65000,
            color: "black",
             image:"https://static.vecteezy.com/system/resources/previews/029/912/633/non_2x/white-city-car-isolated-on-transparent-background-3d-rendering-illustration-free-png.png",
            
          },
          {
            brand: "Tesla",
            model: "Model 3",
            year: 2024,
            price: 42000,
            color: "red",
            image:"https://www.pngmart.com/files/22/Tesla-Model-3-Transparent-PNG.png",
          },
          {
            brand: "Ford",
            model: "Mustang",
            year: 2020,
            price: 35000,
            color: "blue",
            image:"https://i.pinimg.com/originals/88/27/8d/88278db1de04ce2784aecd1eb3764443.png",
          }]
    },

    mutations: {
        ADD_CAR(state, cars){
            state.cars.push(cars)
        },
        DELETE_USER(state, carId){
            state.cars = state.cars.filter((car) => car.id !== carId );
        },
    },

    actions: {
        addUser({commit} , carData){
            commit('ADD_CAR', {
                id: Date.now(),
                brand: carData.brand,
                model: carData.model,
                yaer:carData.yaer,
                prise:carData.price,
                color:carData.color,
                image:carData.image
                
            })
        },

        deleteCar({commit}, carId){
            commit('DELETE_CAR', carId)
        }
    },
});