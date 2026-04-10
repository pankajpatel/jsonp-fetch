export function jsonpFetch<T = unknown>(url: string): Promise<T> {
  return new Promise((resolve, reject) => {
    try{
      const callbackName = `jsonpCallback_${Math.random().toString(36).substr(2, 9)}`;

      // @ts-expect-error
      window[callbackName] = (data: T) => {
        // @ts-expect-error
        delete window[callbackName];
        resolve(data);
      };

      const script = document.createElement('script');
      script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${callbackName}`;
      script.onerror = () => {
        // @ts-expect-error
        delete window[callbackName];
        reject(new Error(`JSONP request to ${url} failed`));
      };

      document.head.appendChild(script);
    } catch (e) {
      reject(e);
    }
  });
}
