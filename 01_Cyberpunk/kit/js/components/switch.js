/**
 * @file    js/components/switch.js
 * @brief   Switch (.switch): tap toggles aria-checked.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/** @brief Switch: tap toggles on/off; the knob slides (CSS transition) and aria-checked follows. */
document.querySelectorAll('.switch').forEach(sw => sw.onclick = () => { const on = sw.classList.toggle('on'); sw.setAttribute('aria-checked', String(on)) })
