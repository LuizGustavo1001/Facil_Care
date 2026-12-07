<template>
  <div class="view regular">
    <!-- About the System View -->
    <AppHeader :title="utils.getPageTitle(PAGES['ABOUT'])" />

    <main class="main regular justify-center flex-grow-1">
      <section class="hero">
        <GroupedContainer>
          <!-- App Info -->
          <div class="card flex flex-column align-center justify-center gap-05">
            <Icon :icon="icons['logo-colorful-bg']" size="125px" />

            <div class="text-center brand-text flex flex-column align-center gap-05">
              <h1>FacilCare</h1>
              <Badge :text="`v${aboutView.version}`" />
            </div>
          </div>

          <!-- Developers Credits -->
          <div class="card credits flex flex-column gap-05 text-center">
            <p>{{ utils.getTranslate(`utils.developedBy`) }} <strong>Luiz Gustavo de Almeida Lopes</strong></p>
          </div>

          <!-- Developers Social Media -->
          <div class="card">
            <ul class="social-media-list flex flex-column gap-05">
              <li
                  v-for="item in aboutView.social"
                  :key="item.id"
              >
                <ActionButton
                    :tag="BUTTON_TAGS.LINK"
                    :to="item.href"
                    target="_blank"
                    :variant="ACTION_BUTTON_VARIANTS.PRIMARY"
                    :borderRadius="BORDER_RADIUS.SMALL"
                    :title="item.name ?? ''"
                    :leftIcon="item.iconFill"
                    :rightIcon="icons['external-link']"
                    rightIconSize="20px"
                />
              </li>
            </ul>
          </div>
        </GroupedContainer>
      </section>
    </main>
  </div>
</template>

<style scoped>
  .hero {
    width: 90dvw;
    max-width: 500px;
    margin: 0 auto;
  }

  .card {
    background: var(--color-bg-subtle);
    padding: var(--spacing-md);
  }

  .credits p {
    font-size: var(--font-body-sm);
  }
</style>

<script setup lang="ts">
  import { PAGES } from "../constants/sysPages"
  import { ACTION_BUTTON_VARIANTS, BUTTON_TAGS } from "../constants/components/buttons"
  import { BORDER_RADIUS } from "../constants/sysStyling"

  import { icons } from "../assets/icons/icons"
  import { aboutView } from "../locales/projectConfig"

  import { useUtils } from "../composables/useUtils"

  import AppHeader from "../components/layout/AppHeader.vue"
  import Icon from "../components/icons/Icon.vue"
  import Badge from "../components/elements/Badge.vue"
  import ActionButton from "../components/buttons/ActionButton.vue"
  import GroupedContainer from "../components/features/GroupedContainer.vue"

  // COMPOSABLES
  const utils = useUtils()
</script>