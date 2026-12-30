<template>
  <div class="view regular">

    <!-- System Terms View -->
    <app-header :title="utils.getPageTitle(SYS_PAGE['TERMS'])" />

    <main class="main regular gap-1">
      <!-- Terms Category -->
      <section class="main-section regular gap-2">
        <div
            v-for="category in termsView.categories"
            :key="category.id"
            class="item flex flex-column gap-05"
        >

          <!-- Category Title -->
          <div class="title flex align-center gap-03">
            <app-icon
                v-if="category.icon"
                :icon="category.icon"
                size="25px"
            />

            <h2>{{ utils.getTranslate(`views.${SYS_PAGE.TERMS}.categories.${category.id}.title`) }}</h2>
          </div>

          <!-- Category Text Content -->
          <ul class="content flex flex-column gap-03 overflow-hidden">
            <li
                v-for="(item, index) in tm(`views.${SYS_PAGE.TERMS}.categories.${category.id}.contents`)"
                :key="index"
                class="flex flex-column"
            >
              <h3>{{ item.title }}</h3>

              <div class="flex flex-column gap-03">
                <p
                  v-for="(subtitle, index) in item.regularSubtitles"
                  :key="index"
                  class="description text-muted"
                >
                  {{ subtitle }}.
                </p>
              </div>

              <div class="flex flex-column gap-03">
                <p
                  v-for="(subtitle, index) in item.destructiveSubtitles"
                  :key="index"
                  class="description"
                >
                  {{ subtitle }}.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
  .item .description { font-size: var(--font-body-sm); }

  .content { border-radius: var(--radius-md); }

  .content li {
    background: var(--color-bg-subtle);
    padding: var(--spacing-md);
    text-align: justify;
  }

  h2, h3 {
    font-weight: var(--medium-weight);
  }
</style>

<script setup lang="ts">
  import { termsView } from "../locales/projectConfig"

  import { SYS_PAGE } from "../constants/sysPages"

  import { useI18n } from "vue-i18n"
  import { useUtils } from "../composables/useUtils"

  import AppHeader from "../components/layout/AppHeader.vue"
  import AppIcon from "../components/icons/AppIcon.vue"

  // COMPOSABLES
  const utils = useUtils()
  const { tm } = useI18n()
</script>