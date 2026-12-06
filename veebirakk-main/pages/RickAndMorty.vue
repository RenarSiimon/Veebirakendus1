<script setup>
import axios from 'axios';
import CharacterCard from '../components/CharacterCard.vue';
import { ref } from 'vue';

let characters = ref([]);
let nextUrl = ref('https://rickandmortyapi.com/api/character');

async function getCharacters(url) {
    if (!url) return;
    let res = await axios.get(url);
    characters.value = res.data.results;
    nextUrl.value = res.data.info.next;
}

getCharacters(nextUrl.value);
</script>

<template>
    <div class="container">
        <button class="button is-primary mb-4" @click="getCharacters(nextUrl)">Next</button>
        <div class="columns is-multiline">
            <div class="column is-one-quarter" v-for="character in characters" :key="character.id">
                <CharacterCard :character="character"></CharacterCard>
            </div>
        </div>
    </div>
</template>