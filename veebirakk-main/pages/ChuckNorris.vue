<script setup>
import { ref } from 'vue';
 
let joke = ref('');
 
fetch("https://api.chucknorris.io/jokes/random")
  .then(res => res.json())
  .then(data => {
    joke.value = data.value;
  });
</script>
 
<template>
  <h1>{{ joke }}</h1>
</template>