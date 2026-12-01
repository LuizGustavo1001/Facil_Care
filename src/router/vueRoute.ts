import { createRouter, createWebHistory } from "vue-router"
import type { RouteRecordRaw } from "vue-router"
import { PAGES } from "../constants/sysPages"
import { i18n } from "../locales/i18n"

// mapping routes
const routes: RouteRecordRaw[] = [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: {
          title: PAGES.HOME
      }
    },
    {
        path: `/${PAGES.REGISTRIES}`,
        name: "registries",
        component: () => import('../views/RegistriesView.vue'),
        meta: {
            title : PAGES.REGISTRIES
        }
    },
    {
        path: `/${PAGES.PATIENT_DATA}`,
        name: "patientData",
        component: () => import('../views/PatientDataView.vue'),
        meta: {
            title : PAGES.PATIENT_DATA
        }
    },
    {
      path: `/${PAGES.WEEK_SCHEDULE}`,
      name: PAGES.WEEK_SCHEDULE,
      component: () => import('../views/WeekSchedule.vue'),
        meta: {
          title: PAGES.WEEK_SCHEDULE
        }
    },
    {
        path: `/${PAGES.MONITORING}/:category`,
        name: 'monitoring',
        component: () => import('../views/MonitoringView.vue'),
        meta: {
            title: PAGES.MONITORING
        }
    },
    {
        path: `/${PAGES.MONITORING}/:category/:monitoring`,
        name: 'monitoring-overview',
        component: () => import('../views/MonitoringOverview.vue'),
        meta: {
            title: PAGES.MONITORING
        }
    },
    {
        path: `/${PAGES.MANAGE}/:category`,
        name: 'manage-overview',
        component: () => import('../views/ManageView.vue'),
        meta: {
            title: PAGES.MANAGE
        }
    },
    {
        path: `/${PAGES.EMERGENCY_DATA}`,
        name: "emergency-data",
        component: () => import('../views/EmergencyDataView.vue'),
        meta: {
            title: PAGES.EMERGENCY_DATA
        }
    },
    {
        path: `/${PAGES.PREFERENCES}`,
        name: 'preferences',
        component: () => import('../views/PreferencesView.vue'),
        meta: {
            title: PAGES.PREFERENCES
        }
    },
    {
      path: `/${PAGES.REGISTER}/:category`,
      name: 'register-form',
      component: () => import('../views/RegisterView.vue'),
      meta: {
          title: PAGES.REGISTER
      }
    },
    {
        path: `/${PAGES.DATA_MANAGEMENT}/:category`,
        name: "data-management",
        component: () => import("../views/DataManagement.vue"),
        meta: {
            title: PAGES.DATA_MANAGEMENT
        }
    },
    {
        path: `/${PAGES.DATA_MANAGEMENT}/${PAGES.IMPORT}/:type`,
        name: 'import-data',
        component: () => import('../views/ImportView.vue'),
        meta: {
            title: PAGES.IMPORT
        }
    },
    {
      path: `/${PAGES.DATA_MANAGEMENT}/${PAGES.EXPORT}/:type`,
      name: "export-data",
      component: () => import('../views/ExportView.vue'),
      meta: {
          title: PAGES.EXPORT
      }
    },
    {
        path: `/${PAGES.USER_MANUAL}`,
        name: 'manual',
        component: () => import('../views/ManualView.vue'),
        meta: {
            title: PAGES.USER_MANUAL
        }
    },
    {
        path: `/${PAGES.TERMS}`,
        name: 'terms',
        component: () => import('../views/TermsView.vue'),
        meta: {
            title: PAGES.TERMS
        }
    },
    {
        path: `/${PAGES.ERASE}`,
        name: 'erase',
        component: () => import('../views/EraseDataView.vue'),
        meta: {
            title: PAGES.ERASE
        }
    },
    {
        path: `/${PAGES.ABOUT}`,
        name: 'aboutSystem',
        component: () => import('../views/AboutView.vue'),
        meta: {
            title: PAGES.ABOUT
        }
    },
    {
        path: "/not-found",
        name: 'not-found',
        component: () => import('../views/AppFallback.vue'),
        meta: {
            title: "notFound"
        }
    },
    // generic route (path not found)
    {
        path: '/:pathMatch(.*)*',
        redirect: '/not-found'
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

// Update document title
router.afterEach((to) => {
    const title = to.meta.title as string | undefined

    if(title) {
        const translated = i18n.global.t(`meta.${title}`)
        document.title = `${translated} | FacilCare`
    }
})

export default router