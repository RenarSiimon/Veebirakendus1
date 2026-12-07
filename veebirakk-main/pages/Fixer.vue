<script setup>
import axios from 'axios';
import { ref, computed, onMounted } from 'vue';

const API_BASE = 'https://data.fixer.io/api';

const apiKey = ref(localStorage.getItem('fixer_api_key') || '');
const loading = ref(false);
const error = ref('');
const ratesData = ref(null);

const amount = ref(1);
const targetCurrency = ref('USD');

const popularSymbols = ['USD', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'SEK', 'NOK', 'PLN', 'CZK', 'HUF', 'RON', 'TRY', 'CNY', 'INR'];

const ratesList = computed(() => {
  if (!ratesData.value?.rates) return [];
  return Object.entries(ratesData.value.rates)
    .map(([code, rate]) => ({ code, rate }))
    .sort((a, b) => a.code.localeCompare(b.code));
});

const converted = computed(() => {
  if (!ratesData.value?.rates || !targetCurrency.value) return null;
  const rate = ratesData.value.rates[targetCurrency.value];
  if (rate == null) return null;
  return (Number(amount.value) || 0) * rate;
});

function saveKey() {
  localStorage.setItem('fixer_api_key', apiKey.value.trim());
}

async function fetchLatest() {
  error.value = '';
  ratesData.value = null;

  const key = apiKey.value.trim();
  if (!key) {
    error.value = 'Sisesta Fixer API võti (access_key). Tasuta võtme saad aadressilt https://fixer.io/signup/free';
    return;
  }

  saveKey();
  loading.value = true;

  try {
    const symbols = popularSymbols.join(',');
    const res = await axios.get(`${API_BASE}/latest`, {
      params: {
        access_key: key,
        symbols,
      },
    });

    if (res.data && res.data.success === false) {
      error.value = res.data.error?.info || res.data.error?.type || 'API viga';
      return;
    }

    ratesData.value = res.data;
    if (!targetCurrency.value || !res.data.rates[targetCurrency.value]) {
      targetCurrency.value = Object.keys(res.data.rates || {})[0] || 'USD';
    }
  } catch (e) {
    error.value = e.response?.data?.error?.info || e.message || 'Päring ebaõnnestus';
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  if (apiKey.value) {
    fetchLatest();
  }
});
</script>

<template>
  <div class="container">
    <h1 class="title is-3 mb-4">Fixer – valuutakursid</h1>
    <p class="mb-4">
      Kasutab
      <a href="https://fixer.io/" target="_blank" rel="noopener">Fixer API</a>
      (tasuta plaan: baasvaluuta EUR, ~100 päringut kuus).
    </p>

    <div class="box">
      <div class="field">
        <label class="label">API võti (access_key)</label>
        <div class="field has-addons">
          <div class="control is-expanded">
            <input
              class="input"
              type="password"
              v-model="apiKey"
              placeholder="Sinu Fixer access_key"
              @keyup.enter="fetchLatest"
            />
          </div>
          <div class="control">
            <button class="button is-primary" :class="{ 'is-loading': loading }" @click="fetchLatest">
              Lae kursid
            </button>
          </div>
        </div>
        <p class="help">Võti salvestatakse brauseri localStorage’isse. Ära jaga seda avalikult.</p>
      </div>
    </div>

    <div v-if="error" class="notification is-danger is-light">
      {{ error }}
    </div>

    <template v-if="ratesData">
      <div class="box mb-5">
        <p class="mb-2">
          <strong>Baas:</strong> {{ ratesData.base }}
          · <strong>Kuupäev:</strong> {{ ratesData.date }}
        </p>

        <div class="columns is-vcentered">
          <div class="column is-narrow">
            <label class="label">Summa ({{ ratesData.base }})</label>
            <input class="input" type="number" min="0" step="any" v-model.number="amount" />
          </div>
          <div class="column is-narrow">
            <label class="label">Sihtvaluuta</label>
            <div class="select is-fullwidth">
              <select v-model="targetCurrency">
                <option v-for="r in ratesList" :key="r.code" :value="r.code">
                  {{ r.code }}
                </option>
              </select>
            </div>
          </div>
          <div class="column">
            <label class="label">Tulemus</label>
            <p class="title is-4 mb-0" v-if="converted != null">
              {{ converted.toFixed(4) }} {{ targetCurrency }}
            </p>
          </div>
        </div>
      </div>

      <div class="table-container">
        <table class="table is-striped is-fullwidth is-hoverable">
          <thead>
            <tr>
              <th>Valuuta</th>
              <th>Kurss (1 {{ ratesData.base }} =)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in ratesList" :key="r.code">
              <td><strong>{{ r.code }}</strong></td>
              <td>{{ Number(r.rate).toFixed(6) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>
