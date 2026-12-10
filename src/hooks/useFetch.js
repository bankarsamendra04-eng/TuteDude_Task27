import { useEffect, useState } from 'react';

/**
 * Custom hook to fetch JSON data from a given URL.
 *
 * @param {string} url - The API endpoint URL to fetch data from.
 * @returns {{ data: any, loading: boolean, error: string | null }}
 */
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) {
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setData(null);
        setError(err.message || 'Something went wrong while fetching data.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return {
    data: url ? data : null,
    loading: url ? loading : false,
    error: url ? error : null,
  };
}

export default useFetch;
