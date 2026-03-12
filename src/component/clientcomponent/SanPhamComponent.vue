<template>
  <div>

    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg navbar-dark nen_header shadow">
      <div class="container">
        <router-link class="navbar-brand ten_thuonghieu" to="/client">
          VELARIA
        </router-link>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarVelaria">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse justify-content-end menu_thanh" id="navbarVelaria">
          <ul class="navbar-nav mb-2 mb-lg-0">
            <li class="nav-item">
              <router-link class="nav-link text_TC" to="/client">Trang chủ</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link text_SP" to="/sanpham">Sản phẩm</router-link>
            </li>
            <li class="nav-item">
              <a class="nav-link text-danger text_DX" @click="logout">Đăng xuất</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- SEARCH -->
    <div class="container my-4">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="d-flex thanh_timkiem">
            <input class="form-control me-2 rounded-pill px-4"
                   type="search"
                   placeholder="Tìm kiếm xe..."
                   v-model="keyword">
            <button class="btn nut_timkiem">
              🔍
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- PRODUCT CARD -->
    <div class="container my-5">
      <div class="row g-4">

        <div v-for="(car, index) in filteredCars"
             :key="index"
             class="col-lg-3 col-md-4 col-sm-6">

          <div class="card card_xe h-100 custom-card">
            <img :src="car.image" class="card-img-top">
            <div class="card-body text-center">
              <h5 class="card-title">{{ car.name }}</h5>
              <p class="text-muted">Giá: {{ car.price }}</p>

              <router-link to="/detail"
                           class="btn btn-outline-dark w-100 mb-2">
                Xem chi tiết
              </router-link>

              <router-link to="/giohang"
                           class="btn btn-outline-dark w-100">
                Thêm vào giỏ hàng
              </router-link>

            </div>
          </div>

        </div>

      </div>
    </div>

    <!-- FOOTER -->
    <footer class="nen_mau py-5 text-white text-center">
      <div class="container">
        <hr>
        <p>© 2026 Velaria. All rights reserved.</p>
        <h2 class="ten_thuonghieu mt-4">VELARIA</h2>
        <hr>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

import anh1 from '@/component/Image/anh1.png'
import anh2 from '@/component/Image/anh2.png'
import anh3 from '@/component/Image/anh3.png'
import anh4 from '@/component/Image/anh4.png'
import anh5 from '@/component/Image/anh5.png'
import anh6 from '@/component/Image/anh6.png'
import anh7 from '@/component/Image/anh7.png'
import anh8 from '@/component/Image/anh8.png'
import anh9 from '@/component/Image/anh9.png'

const router = useRouter()

const logout = () => {
  localStorage.removeItem("role")
  router.push('/login')
}

const keyword = ref('')

const cars = ref([
  { name: 'Lamborghini Aventador', price: '$500.000', image: anh1 },
  { name: 'Ferrari SF90', price: '$500.000', image: anh2 },
  { name: 'Bugatti Tourbillon', price: '$500.000', image: anh3 },
  { name: 'Ferrari SF90 XX', price: '$500.000', image: anh4 },
  { name: 'Lamborghini Revuelto', price: '$500.000', image: anh5 },
  { name: 'Koenigsegg Jesko', price: '$500.000', image: anh6 },
  { name: 'McLaren W1', price: '$500.000', image: anh7 },
  { name: 'Rimac Nevera', price: '$500.000', image: anh8 },
  { name: 'Ferrari F80', price: '$500.000', image: anh9 },
])

const filteredCars = computed(() =>
  cars.value.filter(car =>
    car.name.toLowerCase().includes(keyword.value.toLowerCase())
  )
)
</script>

<style scoped>

.ten_thuonghieu {
  font-family: 'Playfair Display', serif;
  font-size: 28px;
}

.nen_header {
  background: linear-gradient(90deg, #1f232a, #2b3038, #666666);
}

.navbar-nav .nav-link {
  border-radius: 12px;
  transition: 0.3s;
  color: white;
}

.navbar-nav .nav-link:hover {
  background: linear-gradient(135deg, #ff416c, #ff4b2b);
  transform: translateY(-4px);
}

.nut_timkiem {
  background: linear-gradient(135deg, #acacac, #696969);
  color: white;
  border-radius: 50%;
  width: 45px;
  height: 45px;
}

.card_xe img {
  height: 200px;
  object-fit: cover;
}

.custom-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.2);
  transition: 0.3s;
}

.nen_mau {
  background: linear-gradient(90deg, #1f232a, #2b3038, #666666);
}

</style>