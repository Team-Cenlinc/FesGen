<script setup lang="ts">
import { PhArrowLeft, PhGridNine, PhSignpost } from "@phosphor-icons/vue";
import PageTitle from "@/components/PageTitle.vue";
import { messages as m } from "@/i18n";
</script>

<template>
  <main class="not-found">
    <PageTitle :title="m.notFound.title" :subtitle="m.notFound.subtitle">
      <template #icon><PhSignpost :size="30" weight="bold" /></template>
    </PageTitle>
    <p>{{ m.notFound.description }}</p>
    <div class="not-found__actions">
      <RouterLink to="/" replace class="button button--primary">
        <PhArrowLeft :size="18" weight="bold" aria-hidden="true" />
        {{ m.notFound.home }}
      </RouterLink>
      <RouterLink to="/map-art" replace class="button">
        <PhGridNine :size="18" weight="bold" aria-hidden="true" />
        {{ m.notFound.mapArt }}
      </RouterLink>
    </div>
  </main>
</template>

<style scoped>
.not-found {
  display: grid;
  gap: 24px;
  width: var(--page-width);
  margin: 0 auto;
  padding: 40px 0 80px;
}

.not-found__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
