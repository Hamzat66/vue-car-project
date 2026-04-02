<script>
export default {
   data() {

   }
}

</script>

<template>
   <header>
      <div class="logo"><img src="../assets/logo.png" alt="логотип"> </div>
      <div class="navigation">
         <p class=""><a href="a">Главная</a></p>
         <p class=""> <a href="a">О нас</a></p>
         <p class=""> <a href="a"> Контакты</a></p>
      </div>
<div class="buttonHeader"> 
   <button>Связаться</button>
</div>
   </header>

</template>


<style scoped>



header {
   
   padding: 15px;
   display: flex;
   align-items: center;
   justify-content: space-between;
}


.logo>img {
   width: 150px;
}
a{
   font-family: 'Times New Roman',Times, serif;
   color: black;
text-decoration: none;
font-size: 16px;
font-weight: 500;
transition: text=decoracion 0.6s ease;
}

a:hover{
   text-decoration: underline;
}
.buttonHeader > button{
   color: #fff;
   background: black;
   padding: 10px 20px;
   border-radius: 10px;
   border: none;
   transition: transform 800ms ease;
   transition: background 1s ease;
   transition: color 2s ease;
  

}

.buttonHeader > button:hover{
/* transform: scale(1.1); */
background: #fff;
color: #3f3f3f;
}
.navigation{
   display: flex;
}

.navigation > p{
   margin-right: 20px;
}
</style>