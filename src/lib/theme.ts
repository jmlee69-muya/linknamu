export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "linknamu-theme";

/**
 * 첫 화면이 그려지기 전에 테마를 적용하는 스크립트.
 * 저장된 값이 있으면 그 값을, 없으면 운영체제 설정을 따릅니다.
 * React가 로드되기 전에 실행되므로 화면이 깜빡이지 않습니다.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark')document.documentElement.classList.add('dark')}catch(e){}})();`;
