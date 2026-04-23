import { useCallback, useEffect, useState } from "react";

export function useApi(requestFn, runOnMount = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(runOnMount);
  const [error, setError] = useState("");

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError("");

      try {
        const response = await requestFn(...args);
        setData(response.data);
        return response.data;
      } catch (err) {
        setError(err.message || "Request failed.");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [requestFn]
  );

  useEffect(() => {
    if (!runOnMount) {
      return;
    }

    execute().catch(() => {});
  }, [execute, runOnMount]);

  return { data, loading, error, execute, setData };
}
