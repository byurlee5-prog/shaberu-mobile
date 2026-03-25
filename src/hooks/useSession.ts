import { useEffect, useState } from "react";
import { getMe, signup } from "../api/auth";
import { getUsageStatus } from "../api/usage";

export function useSession() {
  const [token, setToken] = useState<string | null>(null);
  const [me, setMe] = useState<any>(null);
  const [usage, setUsage] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [bootstrapped, setBootstrapped] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const sign = await signup();
      const nextToken = sign?.accessToken ?? sign?.token ?? null;

      if (!nextToken) {
        throw new Error("토큰 없음");
      }

      setToken(nextToken);

      const [meResult, usageResult] = await Promise.all([
        getMe(nextToken),
        getUsageStatus(nextToken),
      ]);

      setMe(meResult);
      setUsage(usageResult);
      setBootstrapped(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "연결 실패");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  return { token, me, usage, loading, error, bootstrapped, refresh };
}
