<template>
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-colonka">
          <h3>Для пользователей</h3>
          <ul class="ul">
            <li><a href="#О компании">О компании</a></li>
            <li><a href="#Как купить">Как купить</a></li>
            <li><a href="#Оплата и доставка">Оплата и доставка</a></li>
            <li><a href="#Гарантии">Гарантии</a></li>
            <li><a href="#Контакты">Контакты</a></li>
          </ul>
        </div>
  
        <div class="footer-colonka">
          <h3>Интернет магазин</h3>
          <ul class="ul">
            <li><a href="#Мой профиль">Мой профиль</a></li>
            <li><a href="#Мои заказы">Мои заказы</a></li>
            <li><a href="#Моя корзина">Моя корзина</a></li>
            <li><a href="#Избранные товары">Избранные товары</a></li>
            <li><a href="#Выйти">Выйти</a></li>
          </ul>
        </div>
  
        <div class="footer-colonka">
          <h3>Популярные категории</h3>
          <ul class="ul">
            <li><a href="#Моторы">Моторы</a></li>
            <li><a href="#Колодки">Колодки</a></li>
            <li><a href="#Масло">Масло</a></li>
            <li><a href="#Тормозные диски">Тормозные диски</a></li>
          </ul>
        </div>
  
        <div class="footer-colonka">
          <h3>Контакты</h3>
          <div class="footer-contacts">
            <p>📞 Пн–Вс 9:00–18:00</p>
            <p>✉️ info@Carsale</p>
          </div>
        </div>
      </div>
    </footer>
  </template>
  
  <style scoped>
  .footer {
    background-color: #1a1a1a;
    color: #ccc;
    margin-top: 50px;
    padding: 40px 20px 20px 20px;
  }
  
  .footer-container {
    display: flex;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    flex-wrap: wrap;
    gap: 30px;
  }
  
  .footer-colonka {
    flex: 1;
    min-width: 180px;
  }
  
  .footer-colonka h3 {
    font-size: 18px;
    margin-bottom: 20px;
    color: white;
    width: auto;
  }
  
  .ul {
    list-style: none;
    padding: 0;
  }
  
  .ul li {
    margin-bottom: 10px;
  }
  
  .ul li a {
    color: #aaa;
    text-decoration: none;
    transition: color 0.3s;
  }
  
  .ul li a:hover {
    color: white;
    text-decoration: underline;
  }
  
  .footer-contacts p {
    margin-bottom: 10px;
    color: #aaa;
  }
  
  @media (max-width: 768px) {
    .footer-container {
      flex-direction: column;
      text-align: center;
    }
  }
  </style>

