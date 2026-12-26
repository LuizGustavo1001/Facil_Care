import type { PICKER_ORIENTATION } from "../../constants/components/inputs"

import type { SelectOptionObj } from "../../interfaces/components/IInput"

// 1. Number Digit Picker
export type NumberPickerOrientation = typeof PICKER_ORIENTATION[keyof typeof PICKER_ORIENTATION]

// 2. Select Input
export type SelectOptionPrimitive = string | number
export type SelectOptionItem = SelectOptionObj | SelectOptionPrimitive