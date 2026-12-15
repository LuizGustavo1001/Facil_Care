import {watch} from "vue";
import {currentTheme} from "./useTheme";
import {useUtils} from "./useUtils";


export function usePWATheme() {
    const utils = useUtils()

    watch(currentTheme, () => {
        const metaThemeColor = document.querySelector('meta[name="theme-color"]')

        if(metaThemeColor) {
            const color = utils.getCssVar('--color-bg-primary', document.body)
            metaThemeColor.setAttribute('content', color)
        }
    },
    { immediate: true })
}