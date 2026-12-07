import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
 
import App from './App.vue';
import './style.scss';
 
import ToDo from './pages/ToDo.vue';
import Modals from './pages/Modals.vue';
import Buttons from './pages/Buttons.vue';
import MessageDemo from './pages/MessageDemo.vue';
import ChuckNorris from './pages/ChuckNorris.vue';
<<<<<<< HEAD
import RickAndMorty from './pages/RickAndMorty.vue';
import Fixer from './pages/Fixer.vue';
=======
import RickAndMorty from './pages/RickAndMorty.vue'; // <-- 1. Impordi leht
>>>>>>> bd7fe2fd7b185976e113f289162b331670d22bce
 
const routes = [
  { path: '/', component: ToDo },
  { path: '/modals', component: Modals },
  { path: '/messages', component: MessageDemo },
  { path: '/buttons', component: Buttons },
  { path: '/Chuck', component: ChuckNorris, name: 'ChuckNorris' },
<<<<<<< HEAD
  { path: '/rickandmorty', component: RickAndMorty, name: 'RickAndMorty' },
  { path: '/fixer', component: Fixer, name: 'Fixer' },
=======
  { path: '/rickandmorty', component: RickAndMorty, name: 'RickAndMorty' }, // <-- 2. Lisa ruut
>>>>>>> bd7fe2fd7b185976e113f289162b331670d22bce
];
 
const router = createRouter({
  history: createWebHistory(),
  routes,
});
 
const app = createApp(App);
app.use(router);
app.mount('#app');