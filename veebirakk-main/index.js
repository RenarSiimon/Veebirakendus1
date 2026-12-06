import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
 
import App from './App.vue';
import './style.scss';
 
import ToDo from './pages/ToDo.vue';
import Modals from './pages/Modals.vue';
import Buttons from './pages/Buttons.vue';
import MessageDemo from './pages/MessageDemo.vue';
import ChuckNorris from './pages/ChuckNorris.vue';
import RickAndMorty from './pages/RickAndMorty.vue'; // <-- 1. Impordi leht
 
const routes = [
  { path: '/', component: ToDo },
  { path: '/modals', component: Modals },
  { path: '/messages', component: MessageDemo },
  { path: '/buttons', component: Buttons },
  { path: '/Chuck', component: ChuckNorris, name: 'ChuckNorris' },
  { path: '/rickandmorty', component: RickAndMorty, name: 'RickAndMorty' }, // <-- 2. Lisa ruut
];
 
const router = createRouter({
  history: createWebHistory(),
  routes,
});
 
const app = createApp(App);
app.use(router);
app.mount('#app');