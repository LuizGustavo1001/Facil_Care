q<template>
  <div class="view regular">
    <!-- System User's Manual View -->
    <app-header
        :title="utils.getPageTitle(SYS_PAGE['USER_MANUAL'])"
    />

    <main class="main regular gap-1">
      <section class="main-section regular gap-05">...</section>
    </main>

    <app-footer
        :page="SYS_PAGE.USER_MANUAL"
    />
  </div>
</template>



<script setup lang="ts">
  import { SYS_PAGE } from "../constants/sysPages"

  import { useUtils } from "../composables/useUtils"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppFooter from "../components/layout/AppFooter.vue"

  // COMPOSABLES
  const utils = useUtils()
</script>

<style scoped></style>