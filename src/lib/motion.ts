// Inline <head> script for the motion system (see src/components/anim/MotionRoot.tsx).
/** Runs in <head> before paint. */
export const MOTION_BOOT = `(function(){try{var d=document.documentElement;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js-anim');setTimeout(function(){if(!window.__ccMotion)d.classList.remove('js-anim')},2500)}catch(e){}})();`;
