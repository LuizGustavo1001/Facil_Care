// 1. Footer
export interface FooterButton {
    id: string
    leftIcon: string
    rightIcon?: string
    link: string
}

export interface FooterPage {
    id: string
    buttons: FooterButton[]
}
