<template>
  <div class="container-fluid">
    <div class="row">

      <!-- SIDEBAR -->
      <div class="col-md-3 col-lg-2 tieu_de_tong">
        <h4 class="text-center py-4 name_thuonghieu">VELARIA</h4>

        <div class="tieu_de1"><router-link to="/admin">Quản Lý Sản Phẩm</router-link></div>
        <div class="tieu_de2"><router-link to="/qlhd">Quản Lý Hóa Đơn</router-link></div>
        <div class="tieu_de3"><router-link to="/qlkh">Quản Lý Khách Hàng</router-link></div>
        <div class="tieu_de4"><router-link to="/qlnv">Quản Lý Nhân Viên</router-link></div>
        <div class="tieu_de5"><router-link to="/qlbh">Bán Hàng</router-link></div>
        <div class="tieu_de6"><router-link to="/login">Đăng xuất</router-link></div>
      </div>

      <!-- CONTENT -->
      <div class="col-md-9 col-lg-10 nen">
        <h3 class="mb-4 text-warning">Quản lý nhân viên</h3>

        <div class="card p-4 nen_bang">

          <!-- FORM -->
          <div class="row mb-4">
            <div class="col-md-2">
              <input v-model="form.ten" class="form-control" placeholder="Tên">
            </div>
            <div class="col-md-2">
              <input v-model="form.viTri" class="form-control" placeholder="Vị trí">
            </div>
            <div class="col-md-2">
              <input v-model="form.sdt" class="form-control" placeholder="SĐT">
            </div>
            <div class="col-md-2">
              <input v-model="form.luong" class="form-control" placeholder="Lương">
            </div>
            <div class="col-md-2">
              <input v-model="form.email" class="form-control" placeholder="Email">
            </div>
            <div class="col-md-2">
              <button class="btn nut_themsp w-100" @click="saveNV">
                {{ isEditing ? "Cập nhật" : "Thêm" }}
              </button>
            </div>
          </div>

          <!-- TABLE -->
          <table class="table table-dark table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên</th>
                <th>Vị trí</th>
                <th>SĐT</th>
                <th>Lương</th>
                <th>Email</th>
                <th>Hành động</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="nv in danhSachNV" :key="nv.id">
                <td>{{ nv.id }}</td>
                <td>{{ nv.ten }}</td>
                <td>{{ nv.viTri }}</td>
                <td>{{ nv.sdt }}</td>
                <td>{{ nv.luong }}</td>
                <td>{{ nv.email }}</td>
                <td>
                  <button class="btn btn-warning btn-sm me-2"
                          @click="editNV(nv)">
                    Sửa
                  </button>
                  <button class="btn btn-danger btn-sm"
                          @click="deleteNV(nv.id)">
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
  name: "QLNV",

  data() {
    return {
      danhSachNV: [
        { id: 1, 
        ten: "Nguyễn Văn A", 
        viTri: "Quản lý", 
        sdt: "0123456789", 
        luong: "10.000.000", 
        email: "a@gmail.com" },
        { id: 2, 
        ten: "Trần Thị B", 
        viTri: "Nhân viên", 
        sdt: "0987654321", 
        luong: "8.000.000", 
        email: "b@gmail.com" },
        { id: 3, 
        ten: "Lê Văn C", 
        viTri: "Nhân viên", 
        sdt: "0987654321", 
        luong: "8.000.000", 
        email: "c@gmail.com" },
        { id: 4, 
        ten: "Phạm Thị D", 
        viTri: "Nhân viên", 
        sdt: "0987654321", 
        luong: "8.000.000", 
        email: "d@gmail.com" },
        { id: 5, 
        ten: "Hoàng Văn E", 
        viTri: "Nhân viên", 
        sdt: "0987654321", 
        luong: "8.000.000", 
        email: "e@gmail.com" },
        { id: 6, 
        ten: "Đỗ Thị F", 
        viTri: "Nhân viên", 
        sdt: "0987654321", 
        luong: "8.000.000", 
        email: "f@gmail.com" },
        { id: 7, 
        ten: "Phan Văn G", 
        viTri: "Nhân viên", 
        sdt: "0987654321", 
        luong: "8.000.000", 
        email: "g@gmail.com" },
        { id: 8, 
        ten: "Vũ Thị H", 
        viTri: "Nhân viên", 
        sdt: "0987654321", 
        luong: "8.000.000", 
        email: "h@gmail.com" },
        { id: 9, 
        ten: "Trương Văn I", 
        viTri: "Nhân viên", 
        sdt: "0987654321", 
        luong: "8.000.000", 
        email: "i@gmail.com" },
        { id: 10, 
        ten: "Lý Thị K", 
        viTri: "Nhân viên", 
        sdt: "0987654321", 
        luong: "8.000.000", 
        email: "k@gmail.com" }
      ],

      form: {
        id: null,
        ten: "",
        viTri: "",
        sdt: "",
        luong: "",
        email: ""
      },

      isEditing: false
    }
  },

  methods: {

    saveNV() {
      if (!this.form.ten || !this.form.viTri) {
        alert("Vui lòng nhập đầy đủ thông tin!")
        return
      }

      if (this.isEditing) {
        const index = this.danhSachNV.findIndex(n => n.id === this.form.id)
        this.danhSachNV[index] = { ...this.form }
        this.isEditing = false
      } else {
        this.form.id = Date.now()
        this.danhSachNV.push({ ...this.form })
      }

      this.resetForm()
    },

    editNV(nv) {
      this.form = { ...nv }
      this.isEditing = true
    },

    deleteNV(id) {
      if (confirm("Bạn có chắc muốn xóa không?")) {
        this.danhSachNV = this.danhSachNV.filter(n => n.id !== id)
      }
    },

    resetForm() {
      this.form = {
        id: null,
        ten: "",
        viTri: "",
        sdt: "",
        luong: "",
        email: ""
      }
    }
  }
}
</script>

<style scoped>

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