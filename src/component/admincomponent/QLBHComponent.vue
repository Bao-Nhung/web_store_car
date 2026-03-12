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
        <h3 class="mb-4 text-warning">Quản lý bán hàng</h3>

        <div class="card p-4 nen_bang">

          <!-- FORM -->
          <div class="row mb-4">
            <div class="col-md-2">
              <input v-model="form.khach" class="form-control" placeholder="Tên khách">
            </div>
            <div class="col-md-2">
              <input v-model="form.sanPham" class="form-control" placeholder="Sản phẩm">
            </div>
            <div class="col-md-2">
              <input v-model="form.soLuong" type="number" class="form-control" placeholder="Số lượng">
            </div>
            <div class="col-md-2">
              <input v-model="form.tongTien" type="number" class="form-control" placeholder="Tổng tiền">
            </div>
            <div class="col-md-2">
              <input v-model="form.ngay" type="date" class="form-control">
            </div>
            <div class="col-md-2">
              <button class="btn nut_themsp w-100" @click="saveDon">
                {{ isEditing ? "Cập nhật" : "Thêm" }}
              </button>
            </div>
          </div>

          <!-- TABLE -->
          <table class="table table-dark table-hover">
            <thead>
              <tr>
                <th>Mã Đơn</th>
                <th>Tên Khách</th>
                <th>Sản Phẩm</th>
                <th>Số Lượng</th>
                <th>Tổng Tiền</th>
                <th>Ngày Bán</th>
                <th>Hành động</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="don in danhSachDon" :key="don.id">
                <td>{{ don.id }}</td>
                <td>{{ don.khach }}</td>
                <td>{{ don.sanPham }}</td>
                <td>{{ don.soLuong }}</td>
                <td>{{ don.tongTien }}</td>
                <td>{{ formatDate(don.ngay) }}</td>
                <td>
                  <button class="btn btn-warning btn-sm me-2"
                          @click="editDon(don)">
                    Sửa
                  </button>
                  <button class="btn btn-danger btn-sm"
                          @click="deleteDon(don.id)">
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
  name: "QLBH",

  data() {
    return {
      danhSachDon: [
        {
          id: 1,
          khach: "Nguyễn Văn A",
          sanPham: "Maclaren P1",
          soLuong: 2,
          tongTien: 400000,
          ngay: "2026-02-25"
        },
        {
          id: 2,
          khach: "Trần Thị B",
          sanPham: "BMW X5",
          soLuong: 1,
          tongTien: 70000,
          ngay: "2026-02-26"
        },
        {
          id: 3,
          khach: "Lê Văn C",
          sanPham: "Audi A8",
          soLuong: 1,
          tongTien: 90000,
          ngay: "2026-02-27"
        },
        {
          id: 4,
          khach: "Phạm Thị D",
          sanPham: "Toyota Camry",
          soLuong: 3,
          tongTien: 90000,
          ngay: "2026-02-28"
        },
        {
          id: 5,
          khach: "Nguyễn Văn E",
          sanPham: "Honda Civic",
          soLuong: 2,
          tongTien: 80000,
          ngay: "2026-03-01"
        },
        {
          id: 6,
          khach: "Trần Thị F",
          sanPham: "Ford Mustang",
          soLuong: 1,
          tongTien: 55000,
          ngay: "2026-03-02"
        },
        {
          id: 7,
          khach: "Lê Văn G",
          sanPham: "Tesla Model S",
          soLuong: 1,
          tongTien: 120000,
          ngay: "2026-03-03"
        }
      ],

      form: {
        id: null,
        khach: "",
        sanPham: "",
        soLuong: "",
        tongTien: "",
        ngay: ""
      },

      isEditing: false
    }
  },

  methods: {

    saveDon() {
      if (!this.form.khach || !this.form.sanPham) {
        alert("Vui lòng nhập đầy đủ thông tin!")
        return
      }

      if (this.isEditing) {
        const index = this.danhSachDon.findIndex(d => d.id === this.form.id)
        this.danhSachDon[index] = { ...this.form }
        this.isEditing = false
      } else {
        this.form.id = Date.now()
        this.danhSachDon.push({ ...this.form })
      }

      this.resetForm()
    },

    editDon(don) {
      this.form = { ...don }
      this.isEditing = true
    },

    deleteDon(id) {
      if (confirm("Bạn có chắc muốn xóa không?")) {
        this.danhSachDon = this.danhSachDon.filter(d => d.id !== id)
      }
    },

    resetForm() {
      this.form = {
        id: null,
        khach: "",
        sanPham: "",
        soLuong: "",
        tongTien: "",
        ngay: ""
      }
    },

    formatDate(date) {
      if (!date) return ""
      return new Date(date).toLocaleDateString("vi-VN")
    }
  }
}
</script>

<style scoped>

/* GIỮ NGUYÊN STYLE CỦA BẠN */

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