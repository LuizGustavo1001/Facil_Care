import type { ComponentPublicInstance, MaybeRef } from "vue"

// 1. HTML
export type DOMReference =
    | HTMLElement
    | ComponentPublicInstance
    | DOMReference[]
    | null

export type ClickOutsideTarget = MaybeRef<DOMReference>
