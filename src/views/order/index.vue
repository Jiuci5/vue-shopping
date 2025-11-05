<template>
    <div class="cart-container">
        <div class="cart-title">
            <p>购物车</p>
        </div>
        <div class="section">
      <h2 class="section-title">商品列表</h2>
      <div class="product-ul">
      <ul class="product-list"> 
        <li v-for="item in products" :key="item.id" class="product-item"> 
        <div class="order-img">
            <img :src="item.url" alt="">
        </div>
          <span class="product-name">{{ item.name }}</span> 
          -
          <span class="product-price">{{ item.price }}元</span> 
          <button class="add-to-cart-button" @click="addToCart(item)">添加到购物车</button> 
        </li>
      </ul>
    </div>
         </div>
        <div class="shopping">
      <h2 class="shopping-title">购物车</h2> 
      <div class="shopping-ul">
      <ul class="cart-list"> 
        <li v-for="item in cartItems" :key="item.id" class="cart-item"> 
            <div class="order-img">
            <img :src="item.url" alt="">
        </div>
          <span class="cart-item-name">{{ item.name }}</span> 
          - 
          <span class="cart-item-price">{{ item.price }}元</span> 
          <button class="remove-button" @click="removeFromCart(item.id)">移除</button> 
        </li>
      </ul>
    </div>
      </div>
      <div class="shoping-price">
        <div class="price">
      <p class="total-price">总价: {{ totalPrice }}元 </p>
      <router-link to="/goos"><button class="price-button">提交订单</button></router-link>
      
    </div>
    </div>
    </div>
  </template>
  
  <script>
 
  export default {
    data() {
      return {
        products: [
          { id: 1, name: '【米哈游/未定事件簿】爱如初见系列 亚克力徽章 miHoYo', price: 15 ,url:require("@/assets/images/arcjbj.jpg")},
          { id: 2, name: '【米哈游/未定事件簿】仙境绮遇系列 Q版心型链条徽章 miHoYo', price: 25,url:require("@/assets/images/axbj.jpg")},
          { id: 3, name: '【米哈游/未定事件簿】印象系列 浮雕金属徽章 miHoYo', price: 25,url:require("@/assets/images/jshz.jpg")},
          { id: 4, name: '【米哈游/未定事件簿】爱如初见系列亚克力装饰画miHoYo', price: 48,url:require("@/assets/images/arcjykl.jpg")},
          { id: 5, name: '【米哈游/未定事件簿】未定事件薄官方画集miHoYo', price: 168,url:require("@/assets/images/hj4.jpg")},


        ],
        cartItems: [],
      };
    },
    computed: {
      totalPrice() {
        return this.cartItems.reduce((total, item) => total + item.price, 0);
      },
    },
    methods: {
      addToCart(item) {
        const existingItem = this.cartItems.find(cartItem => cartItem.id === item.id);
        if (!existingItem) {
          this.cartItems.push(item);
        } else {
          alert('该商品已在购物车中');
        }
      },
      removeFromCart(itemId) {
        this.cartItems = this.cartItems.filter(item => item.id !== itemId);
      },
    },
  };
  </script>
  
