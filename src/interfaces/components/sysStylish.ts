import type { BorderSize } from "../../types/sysStylish"

export interface BaseContainerProps {
    // Align the button text at the center
    alignCenter?: boolean

    // Focus shadow effect surround the button
    shadowFocus?: boolean

    // Button stylish
    borderRadius?: BorderSize
}
