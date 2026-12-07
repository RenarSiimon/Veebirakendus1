<template>
  <h1>Hello App!</h1>
 
  <p><strong>Current route path:</strong> {{ $route.fullPath }}</p>
 
<nav>
  <router-link to="/">Go to ToDo</router-link> |
  <router-link to="/modals">Go to Modals</router-link> |
  <router-link to="/buttons">Go to Buttons</router-link> |
  <router-link to="/messages">Go to Messages</router-link> |
  <router-link to="/Chuck">Go to Chuck</router-link> |
  <router-link to="/rickandmorty">Go to Rick and Morty</router-link> |
  <router-link to="/fixer">Go to Fixer</router-link>
</nav>
 
  <main>
    <RouterView />
  </main>
</template>