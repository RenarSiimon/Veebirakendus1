<template>
  <h1>Hello App!</h1>
 
  <p><strong>Current route path:</strong> {{ $route.fullPath }}</p>
 
<nav>
  <router-link to="/">Go to ToDo</router-link> |
  <router-link to="/modals">Go to Modals</router-link> |
  <router-link to="/buttons">Go to Buttons</router-link> |
  <router-link to="/messages">Go to Messages</router-link> |
  <router-link to="/Chuck">Go to Chuck</router-link> |
<<<<<<< HEAD
  <router-link to="/rickandmorty">Go to Rick and Morty</router-link> |
  <router-link to="/fixer">Go to Fixer</router-link>
=======
  <router-link to="/rickandmorty">Go to Rick and Morty</router-link>
>>>>>>> bd7fe2fd7b185976e113f289162b331670d22bce
</nav>
 
  <main>
    <RouterView />
  </main>
</template>