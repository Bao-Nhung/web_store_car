import { createApp } from 'vue'
import App from './App.vue'
import router from './router'   // 👈 thêm dòng này

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

createApp(App)
  .use(router)   // 👈 thêm dòng này
  .mount('#app')