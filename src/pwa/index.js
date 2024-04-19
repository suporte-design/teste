import { checkIfAppleSystem } from "../shared/helpers/checkIfIsAppleDevice"
import infoPwa from "./components/infoPwa.vue"

export class flipPWA {
    static promptInstall = null;
    static slugCanInstallPwa = false;

    constructor($q, store, platforms) {
        this.events = ['mousemove', 'touchmove']
        this.$q = $q
        this.store = store
        this.platform = platforms
    }
    
    isApple() {
       return this.platform.is.ios || this.platform.is.ipad || this.platform.is.iphone || 
       this.platform.is.ipod || this.platform.is.mac
    }
 
    static siteOpenedByPwa() {
        return window.navigator.standalone == true ||
        document.referrer.includes('android-app://') ||
        ["fullscreen", "standalone", "minimal-ui"].some(
            (displayMode) => window.matchMedia('(display-mode: ' + displayMode + ')').matches
        )
    }

    static checkStatusIconInLocalStorage() {
        const status = localStorage.getItem('not-display-pwa-icon');

        if ( !status ) return undefined
        if ( status == "false" ) return undefined
        
        return true
    }

    addListeners() {
        return new Promise((resolve, reject) => { 
            if ( !flipPWA.promptInstall ) {
                reject()
                return;
            } 

            this.events.forEach(event => {
                window.addEventListener(event, () => {   
                    resolve()
                })
            })
        })
    }

    async install() {
        if ( checkIfAppleSystem() || flipPWA.promptInstall ) {
            const isAppleSystem = checkIfAppleSystem() ? 'bottom' : undefined

            setTimeout(() => {
                this.$q.dialog({
                    component: infoPwa,
                    persistent: true,
                    componentProps: {
                        position: isAppleSystem,
                        install: async () => {
                            try {
                                const { outcome } = await this.nativeInstalation()

                                if ( outcome == 'accepted' ) {
                                    this.store.commit('pwa/SET_INSTALLATION_STATUS', null)
                                }

                            } catch (error) {
                                console.log('FLIP PWA Error: ', error)
                            }
                        }
                    }
                })
            }, 10)
        }
    }

    async nativeInstalation() {
        const output = await flipPWA.promptInstall.prompt()

        return output
    }

    // appleTutorial() {
    //     setTimeout(() => {
    //         this.$q.dialog({
    //             component: infoPwa,
    //             componentProps: {
    //                 position: 'bottom'
    //             }
    //         })
    //     }, 10)
    // }
}


// const iterationEvents = () => {
//     const addListeners = (events, callback) => {
//         alert('ADD listener')
//         console.log('Events', events)
//         events.forEach(event => {
//             console.log('Listener event', event)
//             window.addEventListener(event, callback)
//         })
//     }

//     // const removeListeners = (events, callback) => {

//     // }

//     return {
//         addListeners
//         // removeListeners
//     }
// }

// const flipPWA = () => {
//     const $q = useQuasar()


//     // window.addEventListener('appinstalled', () => {
//     //     alert('PWA instalado')
//     // })
// }


// const showDialogInstallPwa = async (installPrompt, $q) => {
//     return new Promise(() => {
//         if ( !installPrompt ) {
//             return
//         }
//     })

    
// };

// export { flipPWA, showDialogInstallPwa }