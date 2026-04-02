<script>
import Footer from './components/Footer.vue';
import Header from './components/Header.vue';

export default {
  components: { Header,Footer },
  data() {
    return {
     
      newCar: {
        brand: "",
        year: "",
        price: "",
        color: "",
        image: "",
      }
    }
  },
  methods: {
    addCar() {
      
      this.$store.dispatch("addCar", {
        brand: this.newCar.brand,
        year: Number(this.newCar.year),
        price: Number(this.newCar.price),
        color: this.newCar.color,
        image: this.newCar.image,
      });

      
      this.newCar = { brand: "", year: "", price: "", color: "", image: "" };
    },

    deleteCar(carId) {
      this.$store.dispatch("deleteCar", carId)
    }
  },
};
</script>

<template>
   
  <div class="videocar"> 
    <video autoplay muted loop playsinline>
      <source src="/video/car.mp4" type="video/mp4">
    </video>
  </div>


  <Header />
  <div class="add-form">
    <div class="input-form">
     
      <h3>Добавить автомобиль</h3>
      
      <input type="text" v-model="newCar.brand" placeholder="Марка (Brand)..." />
      <input type="number" v-model="newCar.year" placeholder="Год (Year)..." />
      <input type="number" v-model="newCar.price" placeholder="Цена (Price)..." />
      <input type="text" v-model="newCar.color" placeholder="Цвет (Color)..." />
      <input type="text" v-model="newCar.image" placeholder="Ссылка на фото..." />

      <button @click="addCar">Добавить</button>

    
    </div>
  </div>

  <div class="user-list">
    <h3>Список автомобилей:</h3>

    

    <div class="card" v-for="car in $store.state.cars" :key="car.id">
     <div class="card_image">
      <img class="img"  :src="car.image" />
     </div>
      <div class="text">
        <h4>Марка: {{ car.brand }}</h4>
      <p>Год: {{ car.year }}</p>
      <p>Цена: {{ car.price }}</p>
      </div>
      <button @click="deleteCar(car.id)">Удалить</button>
    </div>
  </div>


 

<Footer/>
</template>




<style scoped>
/* ВИДЕО ФОН - НОВЫЕ СТИЛИ */
.videocar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;
}

.videocar video {
  position: absolute;
  top: 50%;
  left: 50%;
  min-width: 100%;
  min-height: 100%;
  width: auto;
  height: auto;
  transform: translate(-50%, -50%);
  object-fit: cover;
}

/* ОСТАЛЬНЫЕ СТИЛИ (с небольшими изменениями) */
.img {
  width: 200px;
  height: 100px;
  object-fit: cover;
}

.card {
  width: 200px;
  height: 332px;
  background: rgba(170, 168, 168, 0.85); /* ИЗМЕНЕНО - добавлена прозрачность */
  border-radius: 15px;
  margin: 25px;
  padding: 20px;
  text-align: center;
  transition: transform 700ms ease;
  border: 2px solid black;
  backdrop-filter: blur(2px); /* НОВОЕ - размытие фона */
}

.card:hover {
  transform: scale(1.1);
}

button {
  color: #ffffff;
  background: rgb(0, 0, 0);
  padding: 10px 10px;
  border-radius: 10px;
  border: none;
  transition: transform 800ms ease, background 1s ease, color 2s ease;
  margin: 15px;
  cursor: pointer;
}

button:hover {
  background: #fff;
  color: #000000;
}

.input-form {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: rgba(255, 255, 255, 0.9); /* НОВОЕ - фон для формы */
  padding: 20px;
  border-radius: 15px;
  margin: 20px auto;
  max-width: 400px;
}

.user-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

.user-list h3 {
  width: 100%;
  text-align: center;
  color: white; /* НОВОЕ */
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7); /* НОВОЕ */
  font-size: 24px; /* НОВОЕ */
  margin: 20px 0; /* НОВОЕ */
}

input {
  height: 20px;
  padding: 10px 15px;
  font-size: 14px;
  border-radius: 10px;
  border: 2px solid black;
  background: white;
  color: #333;
  transition: all 0.3s ease;
  margin: 10px;
  width: 200px;
}

/* ДОПОЛНИТЕЛЬНО - для улучшения читаемости текста на видео */
.text h4, .text p {
  color: #000;
  font-weight: 500;
}

</style>