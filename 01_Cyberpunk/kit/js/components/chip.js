/**
 * @file    js/components/chip.js
 * @brief   Filter chips (.chip): each toggles aria-pressed on its own.
 * @version 1.0
 * @author  hongisaac
 * @see     DESIGN.md
 */
/** @brief Chips toggle independently. */
document.querySelectorAll('.chip').forEach(c => c.onclick = () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')))
