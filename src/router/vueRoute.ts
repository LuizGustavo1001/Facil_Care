import { createRouter, createWebHistory } from "vue-router"
import type { RouteRecordRaw } from "vue-router"
import { SYS_PAGE } from "../constants/sysPages"
import { i18n } from "../locales/i18n"

// mapping routes
const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'home',
        component: () => import('../views/HomeView.vue'),
        meta: {
            title: SYS_PAGE.HOME
        }
    },
    {
        path: `/${SYS_PAGE.REGISTRIES}`,
        name: "registries",
        component: () => import('../views/RegistriesView.vue'),
        meta: {
            title : SYS_PAGE.REGISTRIES
        }
    },
    {
        path: `/${SYS_PAGE.PATIENT_DATA}`,
        name: "patientData",
        component: () => import('../views/PatientDataView.vue'),
        meta: {
            title : SYS_PAGE.PATIENT_DATA
        }
    },
    {
        path: `/${SYS_PAGE.WEEK_SCHEDULE}`,
        name: SYS_PAGE.WEEK_SCHEDULE,
        component: () => import('../views/WeekSchedule.vue'),
        meta: {
          title: SYS_PAGE.WEEK_SCHEDULE
        }
    },
    {
        path: `/customize/${SYS_PAGE.QUICK_ACCESS}`,
        name: 'quick-access',
        component: () => import("../views/CustomizeQuickAccess.vue"),
        meta: {
            title: SYS_PAGE.QUICK_ACCESS
        }
    },
    {
        path: `/${SYS_PAGE.MONITORING}/:category`,
        name: 'monitoring',
        component: () => import('../views/MonitoringView.vue'),
        meta: {
            title: SYS_PAGE.MONITORING
        }
    },
    {
        path: `/${SYS_PAGE.MONITORING}/:category/:monitoring`,
        name: 'monitoring-overview',
        component: () => import('../views/MonitoringOverview.vue'),
        meta: {
            title: SYS_PAGE.MONITORING
        }
    },
    {
        path: `/${SYS_PAGE.MANAGE}/:category`,
        name: 'manage-overview',
        component: () => import('../views/ManageView.vue'),
        meta: {
            title: SYS_PAGE.MANAGE
        }
    },
    {
        path: `/${SYS_PAGE.EMERGENCY_DATA}`,
        name: "emergency-data",
        component: () => import('../views/EmergencyDataView.vue'),
        meta: {
            title: SYS_PAGE.EMERGENCY_DATA
        }
    },
    {
        path: `/${SYS_PAGE.PREFERENCES}`,
        name: 'preferences',
        component: () => import('../views/PreferencesView.vue'),
        meta: {
            title: SYS_PAGE.PREFERENCES
        }
    },
    {
        path: `/${SYS_PAGE.REGISTER}/:category`,
        name: 'register-form',
        component: () => import('../views/RegisterView.vue'),
        meta: {
          title: SYS_PAGE.REGISTER
        }
    },
    {
        path: `/${SYS_PAGE.DATA_MANAGEMENT}/:category`,
        name: "data-management",
        component: () => import("../views/DataManagement.vue"),
        meta: {
            title: SYS_PAGE.DATA_MANAGEMENT
        }
    },
    {
        path: `/${SYS_PAGE.DATA_MANAGEMENT}/${SYS_PAGE.IMPORT}/:type`,
        name: 'import-data',
        component: () => import('../views/ImportView.vue'),
        meta: {
            title: SYS_PAGE.IMPORT
        }
    },
    {
        path: `/${SYS_PAGE.DATA_MANAGEMENT}/${SYS_PAGE.EXPORT}/:type`,
        name: "export-data",
        component: () => import('../views/ExportView.vue'),
        meta: {
          title: SYS_PAGE.EXPORT
        }
    },
    {
        path: `/${SYS_PAGE.USER_MANUAL}`,
        name: 'manual',
        component: () => import('../views/ManualView.vue'),
        meta: {
            title: SYS_PAGE.USER_MANUAL
        }
    },
    {
        path: `/${SYS_PAGE.TERMS}`,
        name: 'terms',
        component: () => import('../views/TermsView.vue'),
        meta: {
            title: SYS_PAGE.TERMS
        }
    },
    {
        path: `/${SYS_PAGE.ERASE}`,
        name: 'erase',
        component: () => import('../views/EraseDataView.vue'),
        meta: {
            title: SYS_PAGE.ERASE
        }
    },
    {
        path: `/${SYS_PAGE.ABOUT}`,
        name: 'aboutSystem',
        component: () => import('../views/AboutView.vue'),
        meta: {
            title: SYS_PAGE.ABOUT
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