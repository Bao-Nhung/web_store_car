<template>
  <div>

    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow home-navbar">
      <div class="container">

        <router-link class="navbar-brand home-brand" to="/client">
          VELARIA
        </router-link>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarVelaria">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse justify-content-end home-menu" id="navbarVelaria">
          <ul class="navbar-nav mb-2 mb-lg-0">
            <li class="nav-item">
              <router-link class="nav-link home-nav-link active" to="/client">
                Trang chủ
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link home-nav-link" to="/sanpham">
                Sản phẩm
              </router-link>
            </li>
            <li class="nav-item">
              <a class="nav-link home-nav-link text-danger" @click="logout">
                Đăng xuất
              </a>
            </li>
          </ul>
        </div>

      </div>
    </nav>

    <!-- CAROUSEL -->
    <div id="carouselExample"
         class="carousel slide position-relative home-banner"
         data-bs-ride="carousel"
         data-bs-interval="2000"
         data-bs-pause="false">

      <div class="carousel-inner">
        <div 
          v-for="(img, index) in images" 
          :key="index" 
          :class="['carousel-item', { active: index === 0 }]"
        >
          <img :src="img" class="d-block w-100 home-banner-img">
        </div>
      </div>

      <div class="home-banner-overlay"></div>

      <div class="home-banner-content text-white">
        <h1 class="fw-bold display-4">VELARIA</h1>
        <p class="fs-5">Luxury • Performance • Supercars</p>
        <router-link to="/sanpham" class="btn btn-danger btn-lg mt-3">
          Mua ngay
        </router-link>
      </div>
    </div>

    <!-- GRID SECTION -->
    <div class="container-fluid px-0 home-grid">
      <div class="row g-0">
        <div 
          class="col-md-6 home-grid-item"
          v-for="(item, index) in gridImages"
          :key="index"
        >
          <img :src="item.src" alt="" class="home-grid-img">
          <div class="home-grid-overlay">
            <span class="home-grid-tag">{{ item.tag }}</span>
            <h2 class="home-grid-title">{{ item.title }}</h2>
            <a href="#" class="home-grid-link">Chi Tiết →</a>
          </div>
        </div>
      </div>
    </div>

    <!-- FOOTER -->
    <footer class="home-footer">
      <div class="container">

        <hr class="home-footer-line">

        <p class="home-footer-text">
          © 2026 Velaria. All rights reserved.
        </p>

        <div class="home-footer-brand">
          VELARIA
        </div>

        <hr class="home-footer-line">
      </div>
    </footer>

  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

import anh1 from '@/component/Image/anh1.png'
import anh2 from '@/component/Image/anh2.png'
import anh3 from '@/component/Image/anh3.png'
import anh4 from '@/component/Image/anh4.png'
import anh5 from '@/component/Image/anh5.png'

import anh17 from '@/component/Image/anh17.png'
import anh18 from '@/component/Image/anh18.png'
import anh19 from '@/component/Image/anh19.png'
import anh20 from '@/component/Image/anh20.png'

const router = useRouter()

const logout = () => {
  localStorage.removeItem("role")
  router.push('/login')
}

const images = [anh1, anh2, anh3, anh4, anh5]

const gridImages = [
  { src: anh17, tag: "Collection", title: "New Arrivals" },
  { src: anh18, tag: "Sport Cars", title: "From Italy" },
  { src: anh19, tag: "Ferrari Approved", title: "Performance On Track" },
  { src: anh20, tag: "Sports Cars", title: "Classic Italian Design" }
]
</script>

<style scoped>

/* ================= NAVBAR ================= */

.home-navbar {
  background: linear-gradient(90deg, #1f232a, #2b3038, #666666);
}

.home-brand {
  font-family: 'Playfair Display', serif;
  font-size: 28px;
  padding: 15px 0;
}

.home-menu {
  font-family: 'Playfair Display', serif;
  font-size: 18px;
}

.home-nav-link {
  position: relative;
  padding: 8px 16px;
  border-radius: 12px;
  transition: all 0.3s ease;
  color: #fff;
}

.home-nav-link:hover {
  background: linear-gradient(135deg, #ff416c, #ff4b2b);
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(255, 75, 43, 0.4);
  color: #fff;
}

/* ================= BANNER ================= */

.home-banner-img {
  height: 900px;
  object-fit: cover;
}

.home-banner-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 1;
}

.home-banner-content {
  position: absolute;
  top: 50%;
  left: 8%;
  transform: translateY(-50%);
  z-index: 2;
  font-family: 'Playfair Display', serif;
}

.home-banner-content h1 {
  letter-spacing: 4px;
}

/* ================= GRID ================= */

.home-grid-item {
  position: relative;
  height: 420px;
  overflow: hidden;
}

.home-grid-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.home-grid-item:hover .home-grid-img {
  transform: scale(1.1);
}

.home-grid-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom,
      rgba(0,0,0,0.2),
      rgba(0,0,0,0.7));
  color: #fff;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.home-grid-tag {
  font-size: 14px;
  letter-spacing: 1px;
  opacity: 0.9;
}

.home-grid-title {
  font-size: 32px;
  font-weight: 700;
  margin: 10px 0 20px;
  text-transform: uppercase;
}

.home-grid-link {
  display: inline-block;
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  letter-spacing: 1px;
  border-bottom: 2px solid white;
  padding-bottom: 4px;
  transition: all 0.3s ease;
}

.home-grid-link:hover {
  transform: translateY(-4px);
  color: #ff3b3b;
}

/* ================= FOOTER ================= */

.home-footer {
  background: linear-gradient(90deg, #1f232a, #2b3038, #666666);
  color: #fff;
  padding: 60px 0 30px;
  font-size: 14px;
}

.home-footer-brand {
  font-family: 'Playfair Display', serif;
  text-align: center;
  font-size: 40px;
  letter-spacing: 6px;
  font-weight: 600;
  margin: 40px 0 20px;
}

.home-footer-line {
  border-color: rgba(255,255,255,0.2);
}

.home-footer-text {
  text-align: center;
}

</style>