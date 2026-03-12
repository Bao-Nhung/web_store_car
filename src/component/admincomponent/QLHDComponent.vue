<template>
  <div class="container-fluid">
    <div class="row">

      <!-- SIDEBAR -->
      <div class="col-md-3 col-lg-2 menu tieu_de_tong">
        <h4 class="text-center py-4 name_thuonghieu">VELARIA</h4>

        <div class="tieu_de1">
          <router-link to="/admin">Quản Lý Sản Phẩm</router-link>
        </div>

        <div class="tieu_de2">
          <router-link to="/qlhd">Quản Lý Hóa Đơn</router-link>
        </div>

        <div class="tieu_de3">
          <router-link to="/qlkh">Quản Lý Khách Hàng</router-link>
        </div>

        <div class="tieu_de4">
          <router-link to="/qlnv">Quản Lý Nhân Viên</router-link>
        </div>

        <div class="tieu_de5">
          <router-link to="/qlbh">Bán Hàng</router-link>
        </div>

        <div class="tieu_de6">
          <button class="btn btn-link text-danger p-0" @click="logout">
            Đăng xuất
          </button>
        </div>
      </div>

      <!-- CONTENT -->
      <div class="col-md-9 col-lg-10 content nen">

        <h3 class="mb-4 text-warning qlsx">Quản lý hóa đơn</h3>

        <div class="card p-4 nen_bang">

          <!-- FORM -->
          <div class="row mb-4">
            <div class="col-md-3">
              <input v-model="form.customer" class="form-control" placeholder="Tên người mua">
            </div>
            <div class="col-md-2">
              <input v-model="form.product" class="form-control" placeholder="Sản phẩm">
            </div>
            <div class="col-md-2">
              <input v-model="form.phone" class="form-control" placeholder="SĐT">
            </div>
            <div class="col-md-2">
              <input v-model="form.price" class="form-control" placeholder="Giá">
            </div>
            <div class="col-md-1">
              <input v-model="form.tax" class="form-control" placeholder="Thuế">
            </div>
            <div class="col-md-2">
              <button class="btn nut_themsp w-100" @click="saveBill">
                {{ isEditing ? 'Cập nhật' : 'Thêm' }}
              </button>
            </div>
          </div>

          <!-- TABLE -->
          <table class="table table-dark table-hover bang">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên</th>
                <th>Sản phẩm</th>
                <th>SĐT</th>
                <th>Giá</th>
                <th>Thuế</th>
                <th>Tổng</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="bill in bills" :key="bill.id">
                <td>{{ bill.id }}</td>
                <td>{{ bill.customer }}</td>
                <td>{{ bill.product }}</td>
                <td>{{ bill.phone }}</td>
                <td>{{ bill.price }}</td>
                <td>{{ bill.tax }}</td>
                <td>{{ bill.total }}</td>
                <td>
                  <button class="btn btn-warning btn-sm me-2"
                          @click="editBill(bill)">
                    Sửa
                  </button>
                  <button class="btn btn-danger btn-sm"
                          @click="deleteBill(bill.id)">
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

// Danh sách hóa đơn
const bills = ref([
  {
    id: 1,
    customer: "Nguyễn Văn A",
    product: "Sản phẩm 1",
    phone: "0123456789",
    price: 100000,
    tax: 10000,
    total: 110000
  },
  {
    id: 2,
    customer: "Trần Thị B",
    product: "Sản phẩm 2",
    phone: "0987654321",
    price: 200000,
    tax: 20000,
    total: 220000
  },
  {
    id: 3,
    customer: "Lê Văn C",
    product: "Sản phẩm 3",
    phone: "0912345678",
    price: 150000,
    tax: 15000,
    total: 165000
  },
  {
    id: 4,
    customer: "Phạm Thị D",
    product: "Sản phẩm 4",
    phone: "0901234567",
    price: 300000,
    tax: 30000,
    total: 330000
  },
  {
    id: 5,
    customer: "Hoàng Văn E",
    product: "Sản phẩm 5",
    phone: "0980123456",
    price: 250000,
    tax: 25000,
    total: 275000
  },
  {
    id: 6,
    customer: "Đặng Thị F",
    product: "Sản phẩm 6",
    phone: "0976543210",
    price: 180000,
    tax: 18000,
    total: 198000
  },
  {
    id: 7,
    customer: "Vũ Văn G",
    product: "Sản phẩm 7",
    phone: "0965432109",
    price: 220000,
    tax: 22000,
    total: 242000
  },
  {
    id: 8,
    customer: "Ngô Thị H",
    product: "Sản phẩm 8",
    phone: "0954321098",
    price: 270000,
    tax: 27000,
    total: 297000
  },
  {
    id: 9,
    customer: "Phan Văn I",
    product: "Sản phẩm 9",
    phone: "0943210987",
    price: 320000,
    tax: 32000,
    total: 352000
  },
  {
    id: 10,
    customer: "Trương Thị J",
    product: "Sản phẩm 10",
    phone: "0932109876",
    price: 400000,
    tax: 40000,
    total: 440000
  },
  {
    id: 11,
    customer: "Lý Văn K",
    product: "Sản phẩm 11",
    phone: "0921098765",
    price: 350000,
    tax: 35000,
    total: 385000
  }
])

// Form
const form = ref({
  id: null,
  customer: '',
  product: '',
  phone: '',
  price: '',
  tax: '',
  total: ''
})

const isEditing = ref(false)

// Tính tổng tiền
const calculateTotal = () => {
  const price = Number(form.value.price)
  const tax = Number(form.value.tax)
  form.value.total = price + tax
}

// Thêm hoặc cập nhật
const saveBill = () => {
  if (!form.value.customer || !form.value.product) {
    alert("Vui lòng nhập đầy đủ thông tin")
    return
  }

  calculateTotal()

  if (isEditing.value) {
    const index = bills.value.findIndex(b => b.id === form.value.id)
    bills.value[index] = { ...form.value }
    isEditing.value = false
  } else {
    form.value.id = Date.now()
    bills.value.push({ ...form.value })
  }

  resetForm()
}

// Sửa
const editBill = (bill) => {
  form.value = { ...bill }
  isEditing.value = true
}

// Xóa
const deleteBill = (id) => {
  if (confirm("Bạn có chắc muốn xóa không?")) {
    bills.value = bills.value.filter(b => b.id !== id)
  }
}

// Reset form
const resetForm = () => {
  form.value = {
    id: null,
    customer: '',
    product: '',
    phone: '',
    price: '',
    tax: '',
    total: ''
  }
}

const logout = () => {
  localStorage.removeItem("role")
  router.push('/login')
}
</script>

<style scoped>

/* SIDEBAR */
.tieu_de_tong {
  min-height: 100vh;
  background: linear-gradient(to bottom, #d8a1a6, #9ec3cc, #c78fb3);
  padding: 20px 15px;
}

.name_thuonghieu {
  font-size: 30px;
  font-weight: bold;
  color: #ffe66d;
  letter-spacing: 3px;
}

.tieu_de1,
.tieu_de2,
.tieu_de3,
.tieu_de4,
.tieu_de5,
.tieu_de6 {
  padding: 12px 15px;
  margin: 18px 0;
  border-radius: 10px;
  background: linear-gradient(90deg, #ff9a9e, #fbc2eb, #a6c1ee);
  transition: 0.3s;
}

.tieu_de_tong a {
  text-decoration: none;
  color: white;
  font-weight: 500;
}

.tieu_de1:hover,
.tieu_de2:hover,
.tieu_de3:hover,
.tieu_de4:hover,
.tieu_de5:hover,
.tieu_de6:hover {
  transform: translateX(5px);
}

/* CONTENT */
.nen {
  background: #dcdcdc;
  min-height: 100vh;
  padding: 40px;
}

.nen_bang {
  background: #eeeeee;
  border-radius: 10px;
  box-shadow: 0 6px 15px rgba(0,0,0,0.1);
}

/* BUTTON */
.nut_themsp {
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