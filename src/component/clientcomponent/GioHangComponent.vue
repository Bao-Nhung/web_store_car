<template>
  <div>

    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow nen_header">
      <div class="container">
        <router-link class="navbar-brand ten_thuonghieu" to="/client">
          VELARIA
        </router-link>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarVelaria">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse justify-content-end" id="navbarVelaria">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link class="nav-link" to="/client">Trang chủ</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/sanpham">Sản phẩm</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link text-danger" to="/login">Đăng xuất</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- CART -->
    <div class="container my-5">
      <h2 class="mb-4 fw-bold">🛒 Giỏ hàng của bạn</h2>

      <!-- Header -->
      <div class="row cart-header text-center fw-semibold">
        <div class="col-1">STT</div>
        <div class="col-2">Ảnh</div>
        <div class="col-3">Tên sản phẩm</div>
        <div class="col-2">Số lượng</div>
        <div class="col-2">Giá</div>
        <div class="col-2">Thành tiền</div>
      </div>

      <!-- Items -->
      <div
        v-for="(item, index) in cart"
        :key="index"
        class="row cart-item align-items-center text-center"
      >
        <div class="col-1">{{ index + 1 }}</div>

        <div class="col-2">
          <img :src="item.image" class="cart-img" />
        </div>

        <div class="col-3">{{ item.name }}</div>

        <div class="col-2">
          <button class="qty-btn" @click="decrease(index)">−</button>
          <span class="mx-2">{{ item.quantity }}</span>
          <button class="qty-btn" @click="increase(index)">+</button>
        </div>

        <div class="col-2">${{ formatPrice(item.price) }}</div>

        <div class="col-2 fw-bold">
          ${{ formatPrice(item.price * item.quantity) }}
        </div>
      </div>

      <!-- Total -->
      <div class="d-flex justify-content-end mt-4">
        <div class="text-end">
          <h5>
            Tổng tiền:
            <span class="text-danger fw-bold">
              ${{ formatPrice(totalPrice) }}
            </span>
          </h5>

          <button class="btn btn-dark px-5 py-2 mt-3">
            Thanh toán
          </button>
        </div>
      </div>
    </div>

    <!-- FOOTER -->
    <footer class="nen_mau text-white text-center py-4">
      <div class="container">
        <hr>
        <p>© 2026 Velaria. All rights reserved.</p>
        <h3 class="ten_thuonghieu">VELARIA</h3>
        <hr>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

import img1 from '@/component/Image/anh23.png'
import img2 from '@/component/Image/anh24.png'
import img3 from '@/component/Image/anh25.png'

const cart = ref([
  { name: 'Pagani', price: 450000, quantity: 1, image: img1 },
  { name: 'Ferrari', price: 320000, quantity: 2, image: img2 },
  { name: 'Porsche', price: 180000, quantity: 1, image: img3 },
])

const increase = (index) => {
  cart.value[index].quantity++
}

const decrease = (index) => {
  if (cart.value[index].quantity > 1) {
    cart.value[index].quantity--
  }
}

const totalPrice = computed(() =>
  cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
)

const formatPrice = (value) => {
  return value.toLocaleString()
}
</script>

<style scoped>

body {
  background-color: #f8f9fa;
}

.nen_header {
  background: linear-gradient(90deg, #1f232a, #2b3038, #666666);
}

.ten_thuonghieu {
  font-family: 'Playfair Display', serif;
  font-weight: 700;
}

.cart-header {
  background: #000;
  color: #fff;
  padding: 12px 0;
  border-radius: 6px;
}

.cart-item {
  background: #fff;
  margin-top: 15px;
  padding: 15px 0;
  border-radius: 8px;
  transition: 0.3s;
}

.cart-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
}

.cart-img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
}

.qty-btn {
  width: 28px;
  height: 28px;
  border: none;
  background: #000;
  color: #fff;
  border-radius: 50%;
  cursor: pointer;
}

.qty-btn:hover {
  background: #444;
}

.btn-dark {
  border-radius: 30px;
  font-weight: 600;
  transition: 0.3s;
}

.btn-dark:hover {
  transform: translateY(-2px);
}

.nen_mau {
  background: linear-gradient(90deg, #1f232a, #2b3038, #666666);
}

</style>