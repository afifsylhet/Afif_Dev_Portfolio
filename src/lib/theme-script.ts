/** Runs before paint to prevent theme flash. Keep in sync with ThemeProvider. */
export const themeInitScript = `(function(){try{var d=document.documentElement,c=d.classList,t=localStorage.getItem("theme")||"dark";if(t==="system"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}c.remove("light","dark");c.add(t);d.style.colorScheme=t}catch(e){}})();`;
