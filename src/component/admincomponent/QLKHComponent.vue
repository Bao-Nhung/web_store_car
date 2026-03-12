<template>
  <div class="container-fluid">
    <div class="row">

      <!-- SIDEBAR (GIỮ NGUYÊN) -->
      <div class="col-md-3 col-lg-2 menu tieu_de_tong">
        <h4 class="text-center py-4 name_thuonghieu">VELARIA</h4>

        <div class="tieu_de1"><router-link to="/admin">Quản Lý Sản Phẩm</router-link></div>
        <div class="tieu_de2"><router-link to="/qlhd">Quản Lý Hóa Đơn</router-link></div>
        <div class="tieu_de3"><router-link to="/qlkh">Quản Lý Khách Hàng</router-link></div>
        <div class="tieu_de4"><router-link to="/qlnv">Quản Lý Nhân Viên</router-link></div>
        <div class="tieu_de5"><router-link to="/qlbh">Bán Hàng</router-link></div>
        <div class="tieu_de6"><router-link to="/login">Đăng xuất</router-link></div>
      </div>

      <!-- CONTENT -->
      <div class="col-md-9 col-lg-10 content nen">

        <h3 class="mb-4 text-warning">Quản lý khách hàng</h3>

        <div class="card p-4 nen_bang">

          <!-- FORM NẰM NGANG GIỐNG ẢNH -->
          <div class="row mb-4">
            <div class="col-md-2">
              <input v-model="form.ten" class="form-control" placeholder="Tên">
            </div>
            <div class="col-md-2">
              <input v-model="form.sdt" class="form-control" placeholder="SĐT">
            </div>
            <div class="col-md-3">
              <input v-model="form.email" class="form-control" placeholder="Email">
            </div>
            <div class="col-md-3">
              <input v-model="form.diaChi" class="form-control" placeholder="Địa chỉ">
            </div>
            <div class="col-md-2">
              <button class="btn nut_themsp w-100" @click="saveKH">
                {{ isEditing ? "Cập nhật" : "Thêm" }}
              </button>
            </div>
          </div>

          <!-- TABLE GIỐNG ẢNH -->
          <table class="table table-dark table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên</th>
                <th>SĐT</th>
                <th>Email</th>
                <th>Địa chỉ</th>
                <th>Hành động</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="kh in danhSachKH" :key="kh.id">
                <td>{{ kh.id }}</td>
                <td>{{ kh.ten }}</td>
                <td>{{ kh.sdt }}</td>
                <td>{{ kh.email }}</td>
                <td>{{ kh.diaChi }}</td>
                <td>
                  <button class="btn btn-warning btn-sm me-2"
                          @click="editKH(kh)">
                    Sửa
                  </button>
                  <button class="btn btn-danger btn-sm"
                          @click="deleteKH(kh.id)">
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

<script>
export default {
  name: "QLKH",

  data() {
    return {
      danhSachKH: [
        { id: 1,
         ten: "Nguyễn Văn A", 
         sdt: "0123456789", 
         email: "a@gmail.com", 
         diaChi: "Hà Nội" },
        { id: 2, 
        ten: "Trần Thị B", 
        sdt: "0987654321", 
        email: "b@gmail.com", 
        diaChi: "Thái Nguyên" },
        { id: 3, 
        ten: "Lê Văn C", 
        sdt: "0987654321", 
        email: "c@gmail.com", 
        diaChi: "Hải Phòng" },
        { id: 4, 
        ten: "Phạm Thị D", 
        sdt: "0987654321", 
        email: "d@gmail.com", 
        diaChi: "Hải Dương" },
        { id: 5, 
        ten: "Hoàng Văn E", 
        sdt: "0987654321", 
        email: "e@gmail.com", 
        diaChi: "Hà Nội" },
        { id: 6, 
        ten: "Đỗ Thị F", 
        sdt: "0987654321", 
        email: "f@gmail.com", 
        diaChi: "Hà Nội" },
        { id: 7, 
        ten: "Phan Văn G", 
        sdt: "0987654321", 
        email: "g@gmail.com", 
        diaChi: "Hà Nội" },
        { id: 8, 
        ten: "Vũ Thị H", 
        sdt: "0987654321", 
        email: "h@gmail.com", 
        diaChi: "Hà Nội" },
        { id: 9, 
        ten: "Trương Văn I", 
        sdt: "0987654321", 
        email: "i@gmail.com", 
        diaChi: "Hà Nội" },
        { id: 10, 
        ten: "Lý Thị K", 
        sdt: "0987654321", 
        email: "k@gmail.com", 
        diaChi: "Hà Nội" }
      ],

      form: {
        id: null,
        ten: "",
        sdt: "",
        email: "",
        diaChi: ""
      },

      isEditing: false
    }
  },

  methods: {

    saveKH() {
      if (!this.form.ten || !this.form.sdt) {
        alert("Vui lòng nhập đầy đủ thông tin!")
        return
      }

      if (this.isEditing) {
        const index = this.danhSachKH.findIndex(k => k.id === this.form.id)
        this.danhSachKH[index] = { ...this.form }
        this.isEditing = false
      } else {
        this.form.id = Date.now()
        this.danhSachKH.push({ ...this.form })
      }

      this.resetForm()
    },

    editKH(kh) {
      this.form = { ...kh }
      this.isEditing = true
    },

    deleteKH(id) {
      if (confirm("Bạn có chắc muốn xóa không?")) {
        this.danhSachKH = this.danhSachKH.filter(k => k.id !== id)
      }
    },

    resetForm() {
      this.form = {
        id: null,
        ten: "",
        sdt: "",
        email: "",
        diaChi: ""
      }
    }
  }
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