// Läuft vor dem ersten Zeichnen, damit das Farbschema nicht aufblitzt.
export const THEME_SCRIPT = `(function(){var d=document.documentElement;var p='auto';try{var v=localStorage.getItem('theme');if(v==='light'||v==='dark')p=v;}catch(e){}var dark=p==='dark'||(p==='auto'&&window.matchMedia('(prefers-color-scheme: dark)').matches);d.dataset.theme=dark?'dark':'light';d.dataset.themePref=p;})();`;
