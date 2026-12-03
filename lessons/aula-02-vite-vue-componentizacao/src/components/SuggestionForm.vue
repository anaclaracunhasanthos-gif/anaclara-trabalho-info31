<script setup>
import { ref } from 'vue'
const emit = defineEmits(['sugestao'])
const titulo = ref('')
const descricao = ref('')
const erroTitulo = ref('')
const erroDescricao = ref('')
const sucesso = ref('')
function editar(campo) {
  sucesso.value = ''
  if (campo === 'titulo') erroTitulo.value = ''
  else erroDescricao.value = ''
}
function limpar() {
  titulo.value = ''; descricao.value = ''
  erroTitulo.value = ''; erroDescricao.value = ''; sucesso.value = ''
}
function registrar() {
  const t = titulo.value.trim(), d = descricao.value.trim()
  sucesso.value = ''
  erroTitulo.value = t.length < 5 || t.length > 60 ? 'Informe um título de 5 a 60 caracteres.' : ''
  erroDescricao.value = d.length < 15 || d.length > 300 ? 'Informe uma descrição de 15 a 300 caracteres.' : ''
  if (erroTitulo.value || erroDescricao.value) return
  emit('sugestao', { titulo: t, descricao: d })
  limpar()
  sucesso.value = 'Sugestão registrada nesta sessão.'
}
</script>
<template>
  <section class="suggestions">
    <h2>Proponha uma melhoria</h2>
    <form data-testid="suggestion-form" novalidate @submit.prevent="registrar">
      <label for="suggestion-title">Título</label>
      <p id="title-hint">De 5 a 60 caracteres, sem contar espaços externos.</p>
      <input id="suggestion-title" v-model="titulo" data-testid="title-input" :aria-invalid="!!erroTitulo" aria-describedby="title-hint title-error" @input="editar('titulo')" />
      <p id="title-error" data-testid="title-error" role="alert">{{ erroTitulo }}</p>
      <label for="suggestion-description">Descrição</label>
      <p id="description-hint">De 15 a 300 caracteres, sem contar espaços externos.</p>
      <textarea id="suggestion-description" v-model="descricao" data-testid="description-input" :aria-invalid="!!erroDescricao" aria-describedby="description-hint description-error" @input="editar('descricao')" />
      <p id="description-error" data-testid="description-error" role="alert">{{ erroDescricao }}</p>
      <div class="actions"><button type="submit" data-testid="submit-suggestion">Registrar</button><button type="button" data-testid="clear-suggestion" @click="limpar">Limpar</button></div>
      <p data-testid="suggestion-success" role="status">{{ sucesso }}</p>
    </form>
  </section>
</template>
<style scoped>
.suggestions {padding: 24px; background:#f4f7f5; margin-top:24px}
form {display:grid; gap:8px}
label {font-weight:bold}
input, textarea {padding:12px; border:1px solid #526b5a; border-radius:4px; font:inherit; width:100%; box-sizing:border-box}
textarea {min-height:100px}
p {margin:0}
[role="alert"] {color:#9b2020}
.actions {display:flex; gap:12px; flex-wrap:wrap}
button {padding:12px 18px; border:1px solid #005c2e; border-radius:4px; background:#005c2e; color:white; font-weight:bold}
:focus-visible {outline:3px solid #a45b00; outline-offset:3px}
</style>
