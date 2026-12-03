<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ProjectCard from './components/ProjectCard.vue'
import AppFooter from './components/AppFooter.vue'
import SuggestionForm from './components/SuggestionForm.vue'
const interesses = ref(0)
const totalSugestoes = ref(0)
const ultima = ref(null)
function registrarInteresse() { interesses.value++ }
function registrarSugestao(sugestao) {
  totalSugestoes.value++
  ultima.value = sugestao
}
</script>
<template>
  <div class="page-shell">
    <AppHeader />
    <main>
      <ProjectCard titulo="Histórias que aproximam" descricao="Encontro demonstrativo para conversar sobre livros e valorizar histórias da comunidade." @interesse="registrarInteresse" />
      <ProjectCard titulo="Leitura compartilhada" descricao="Roda fictícia de leitura e troca de experiências entre estudantes." @interesse="registrarInteresse" />
      <p>Total de interesses: <strong data-testid="interest-total">{{ interesses }}</strong></p>
      <SuggestionForm @sugestao="registrarSugestao" />
      <section aria-live="polite">
        <h2>Resumo das sugestões</h2>
        <p>Total nesta sessão: <strong data-testid="suggestion-total">{{ totalSugestoes }}</strong></p>
        <p>Último título: <span data-testid="suggestion-last-title">{{ ultima?.titulo || '' }}</span></p>
        <p>Última descrição: <span data-testid="suggestion-last-description" class="description">{{ ultima?.descricao || '' }}</span></p>
      </section>
    </main>
    <AppFooter />
  </div>
</template>
<style scoped>
main {display:grid;gap:16px}
.description {white-space:pre-wrap;overflow-wrap:anywhere}
</style>
