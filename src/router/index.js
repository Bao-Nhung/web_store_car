import { createRouter, createWebHistory } from 'vue-router'

// Import page
import LoginClient from '../page/Client/LoginClient.vue'
import LoginAdmin from '../page/admin/LoginAdmin.vue'
import QLHD from '../component/admincomponent/QLHDComponent.vue' // 

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: LoginClient
  },
  {
    path: '/admin',
    component: () => import('../page/admin/AdminDashboard.vue')
  },
  {
    path: '/qlhd', // 
    component: QLHD
  },
    {
    path: '/qlkh', // 
    component: () => import('../component/admincomponent/QLKHComponent.vue')
  },
      {
    path: '/qlnv', // 
    component: () => import('../component/admincomponent/QLNVComponent.vue')
  },
        {
    path: '/qlbh', // 
    component: () => import('../component/admincomponent/QLBHComponent.vue')
  },
  {
    path: '/client',
    component: () => import('../page/Client/ClientDashboard.vue')
  },
{
  path: '/sanpham',
  component: () => import('../component/clientcomponent/SanPhamComponent.vue')
},
{
  path: '/detail',
  component: () => import('../component/clientcomponent/DetailComponent.vue')
},
{
  path: '/giohang',
  component: () => import('../component/clientcomponent/GioHangComponent.vue')
}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router