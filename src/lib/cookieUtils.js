export const getCookie = (name) => {
    const cookieArr = document.cookie.split('; ');
    for (let i = 0; i < cookieArr.length; i++) {
      const [key, value] = cookieArr[i].split('=');
      if (key === name) return value;
    }
    return null;
  };
  
  export const setCookie = (name, value, days = 1) => {
    const expires = new Date(Date.now() + days * 86400000).toUTCString();
    document.cookie = `${name}=${value}; path=/; expires=${expires}`;
  };
  