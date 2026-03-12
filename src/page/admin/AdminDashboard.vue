<template>
  <div class="container-fluid">
    <div class="row">

      <!-- SIDEBAR -->
      <div class="col-md-3 col-lg-2 sidebar">
        <h4 class="text-center py-4 brand">VELARIA</h4>

        <div class="menu-item">
          <router-link to="/admin">Quản Lý Sản Phẩm</router-link>
        </div>

        <div class="menu-item">
          <router-link to="/qlhd">Quản Lý Hóa Đơn</router-link>
        </div>

        <div class="menu-item">
          <router-link to="/qlkh">Quản Lý Khách Hàng</router-link>
        </div>

        <div class="menu-item">
          <router-link to="/qlnv">Quản Lý Nhân Viên</router-link>
        </div>

        <div class="menu-item">
          <router-link to="/qlbh">Bán Hàng</router-link>
        </div>

        <div class="menu-item">
          <button class="btn btn-link text-danger p-0" @click="logout">
            Đăng xuất
          </button>
        </div>
      </div>

      <!-- CONTENT -->
      <div class="col-md-9 col-lg-10 content">
        <h3 class="mb-4 text-warning">Quản lý sản phẩm</h3>

        <div class="card card-custom p-4">

          <!-- BUTTON -->
          <button class="btn btn-add mb-4" @click="openAdd">
            Thêm sản phẩm
          </button>

          <!-- FORM -->
          <div v-if="showForm" class="mb-4">
            <div class="row g-3">
              <div class="col-md-3">
                <input v-model="form.brand" class="form-control" placeholder="Hãng xe">
              </div>
              <div class="col-md-3">
                <input v-model="form.name" class="form-control" placeholder="Tên xe">
              </div>
              <div class="col-md-3">
                <input v-model.number="form.price" type="number" class="form-control" placeholder="Giá">
              </div>
              <div class="col-md-3">
                <button class="btn btn-success me-2" @click="saveCar">
                  Lưu
                </button>
                <button class="btn btn-secondary" @click="cancelForm">
                  Hủy
                </button>
              </div>
            </div>
          </div>

          <!-- TABLE -->
          <table class="table table-dark table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Hãng</th>
                <th>Tên xe</th>
                <th>Giá</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="car in cars" :key="car.id">
                <td>{{ car.id }}</td>
                <td>{{ car.brand }}</td>
                <td>{{ car.name }}</td>
                <td>{{ car.price }} $</td>
                <td>
                  <button class="btn btn-warning btn-sm me-2" @click="editCar(car)">
                    Sửa
                  </button>
                  <button class="btn btn-danger btn-sm" @click="deleteCar(car.id)">
                    Xóa
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// ===== DATA =====
const cars = ref([
  { id: 1, 
    brand: "BMW", 
    name: "X5", 
    price: 70000 },
  { id: 2, 
    brand: "Mercedes", 
    name: "C300", 
    price: 50000 },
  { id: 3, 
    brand: "Audi", 
    name: "A4", 
    price: 45000 },
    { id: 4, 
      brand: "Lamborghini", 
      name: "Aventador", 
      price: 500000 },
  { id: 5, 
    brand: "Ferrari", 
    name: "488 GTB", 
    price: 300000 },
    { id: 6, 
    brand: "Koenigsegg", 
    name: "Jesko", 
    price: 500000 },
    { id: 7, 
    brand: "McLaren", 
    name: "P1", 
    price: 300000 },
    { id: 8, 
    brand: "Bugatti", 
    name: "Veyron", 
    price: 2000000 },
])

// ===== FORM ===== 
const showForm = ref(false)
const isEditing = ref(false)

const form = ref({
  id: null,
  brand: '',
  name: '',
  price: null
})

// ===== LOGOUT =====
const logout = () => {
  localStorage.removeItem("role")
  router.push('/login')
}

// ===== OPEN ADD =====
const openAdd = () => {
  showForm.value = true
  isEditing.value = false
  form.value = { id: null, brand: '', name: '', price: null }
}

// ===== SAVE =====
const saveCar = () => {
  if (!form.value.brand || !form.value.name || !form.value.price) {
    alert("Vui lòng nhập đầy đủ thông tin!")
    return
  }

  if (isEditing.value) {
    const index = cars.value.findIndex(c => c.id === form.value.id)
    if (index !== -1) {
      cars.value[index] = { ...form.value }
    }
  } else {
    const newId = cars.value.length
      ? Math.max(...cars.value.map(c => c.id)) + 1
      : 1

    cars.value.push({
      id: newId,
      brand: form.value.brand,
      name: form.value.name,
      price: form.value.price
    })
  }

  cancelForm()
}

// ===== EDIT =====
const editCar = (car) => {
  showForm.value = true
  isEditing.value = true
  form.value = { ...car }
}

// ===== DELETE =====
const deleteCar = (id) => {
  if (confirm("Bạn có chắc muốn xóa?")) {
    cars.value = cars.value.filter(c => c.id !== id)
  }
}

// ===== CANCEL =====
const cancelForm = () => {
  showForm.value = false
  isEditing.value = false
}
</script>

<style scoped>

/* SIDEBAR */
.sidebar {
  min-height: 100vh;
  background: linear-gradient(to bottom, #d8a1a6, #9ec3cc, #c78fb3);
  padding: 20px 15px;
}

.brand {
  font-size: 30px;
  font-weight: bold;
  color: #ffe66d;
  letter-spacing: 3px;
}

.menu-item {
  padding: 12px 15px;
  margin: 18px 0;
  border-radius: 10px;
  background: linear-gradient(90deg, #ff9a9e, #fbc2eb, #a6c1ee);
  transition: 0.3s;
}

.menu-item a {
  text-decoration: none;
  color: white;
  font-weight: 500;
}

.menu-item:hover {
  transform: translateX(5px);
}

/* CONTENT */
.content {
  background: #dcdcdc;
  min-height: 100vh;
  padding: 40px;
}

.card-custom {
  background: #eeeeee;
  border-radius: 10px;
  box-shadow: 0 6px 15px rgba(0,0,0,0.1);
}

/* BUTTON */
.btn-add {
  background: linear-gradient(90deg, #00c6ff, #0072ff);
  color: white;
  border: none;
  padding: 10px 25px;
  font-weight: 600;
  border-radius: 8px;
}

.table-dark {
  background-color: #1e1e1e !important;
}

.table-dark th {
  background-color: #111 !important;
}

</style>