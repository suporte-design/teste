import { Cookies } from "quasar";

export const checkIfPwaInstalledApple = () => {
    return Cookies.has('pwa-installed')
}