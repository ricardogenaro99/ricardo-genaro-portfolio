export const helpHttp = () => {
  const customFetch = (endpoint, options = {}) => {
    const defaultHeader = {
      Accept: "application/json",
    };

    const controller = new AbortController();
    const requestOptions = {
      ...options,
      signal: controller.signal,
      method: options.method || "GET",
      headers: options.headers
        ? { ...defaultHeader, ...options.headers }
        : defaultHeader,
    };

    if (requestOptions.body !== undefined && requestOptions.body !== null) {
      requestOptions.body = JSON.stringify(requestOptions.body);
    } else {
      delete requestOptions.body;
    }

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 10000);

    return fetch(endpoint, requestOptions)
      .then((res) =>
        res.ok
          ? res.json()
          : Promise.reject({
              err: true,
              status: res.status || "00",
              statusText: res.statusText || "Ocurrió un error",
            })
      )
      .catch((err) => ({
        err: true,
        status: err?.status || "00",
        statusText: err?.statusText || err?.message || "Ocurrió un error",
      }))
      .finally(() => {
        clearTimeout(timeoutId);
      });
  };

  const get = (url, options = {}) => customFetch(url, options);

  const post = (url, options = {}) =>
    customFetch(url, { ...options, method: "POST" });

  const put = (url, options = {}) =>
    customFetch(url, { ...options, method: "PUT" });

  const del = (url, options = {}) =>
    customFetch(url, { ...options, method: "DELETE" });

  return {
    get,
    post,
    put,
    del,
  };
};
