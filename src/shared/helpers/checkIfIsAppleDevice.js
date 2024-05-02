export const checkIfAppleSystem = () => {
    return /iPhone|iPad|iPod|Mac/i.test(navigator.userAgent)
}