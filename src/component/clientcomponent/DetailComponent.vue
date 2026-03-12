<template>
  <div>

    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow nen_header">
      <div class="container">

        <router-link class="navbar-brand brand-name ten_thuonghieu" to="/client">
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
              <router-link class="nav-link text-danger text_DX" to="/login">Đăng xuất</router-link>
            </li>
          </ul>
        </div>

      </div>
    </nav>

    <!-- PRODUCT DETAIL -->
    <div class="container my-5">
      <div class="row align-items-center product-detail">

        <div class="col-lg-6 mb-4 mb-lg-0">
          <div class="product-image">
            <img :src="productImage" alt="Velaria X1">
          </div>
        </div>

        <div class="col-lg-6">
          <h2 class="product-title">Lamborghini Aventador</h2>

          <p class="product-price">Giá: $500.000</p>

          <ul class="product-info">
            <li><strong>Động cơ:</strong> V8 Twin Turbo</li>
            <li><strong>Công suất:</strong> 720 HP</li>
            <li><strong>Tăng tốc:</strong> 0–100 km/h trong 2.9s</li>
            <li><strong>Vận tốc tối đa:</strong> 340 km/h</li>
            <li><strong>Nhiên liệu:</strong> Xăng</li>
          </ul>

          <div class="product-actions">
            <button class="btn btn-dark me-2">Mua ngay</button>
            <button class="btn btn-outline-dark">Liên hệ tư vấn</button>
          </div>
        </div>

      </div>
    </div>

    <!-- FOOTER -->
    <footer class="nen_mau">
      <div class="container">
        <hr class="footer-line">

        <p class="chu_footer">
          * The consumption and emissions values in the website refer to your geographical IP.
          This value might be unrealistic if you navigate using VPN.
        </p>

        <div class="chu_nen2">
          <p>
            From © 2026 Velaria. <br>
            All of you.
          </p>

          <p class="chu_nen3">
            WARNING ABOUT ILLEGAL OFFERS OF ALLEGED SHARES OF VELARIA.
          </p>
        </div>

        <div class="name_thuong_hieu">
          VELARIA
        </div>

        <hr class="footer-line">
      </div>
    </footer>

  </div>
</template>

<script setup>
import productImg from '@/component/Image/anh1.png'

const productImage = productImg
</script>

<style scoped>

body {
  background-color: #f8f9fa;
}

.product-detail {
  background: #fff;
}

.product-image img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  border-radius: 12px;
}

.product-title {
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 15px;
}

.product-price {
  font-size: 22px;
  font-weight: 500;
  color: #000;
  margin-bottom: 20px;
}

.product-info {
  list-style: none;
  padding: 0;
  margin-bottom: 30px;
}

.product-info li {
  font-size: 15px;
  padding: 8px 0;
  border-bottom: 1px solid #eaeaea;
}

.product-info strong {
  width: 140px;
  display: inline-block;
}

.product-actions .btn {
  padding: 10px 22px;
  border-radius: 25px;
}

.nen_mau {
  padding-bottom: 33px;
  background: linear-gradient(90deg, #1f232a, #2b3038, #666666);
  color: white;
}

.btn-dark {
  border-radius: 30px;
  font-weight: 600;
}

.btn-dark:hover {
  transform: translateY(-2px);
  transition: 0.3s;
}

</style>