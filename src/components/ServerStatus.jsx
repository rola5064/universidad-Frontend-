import { useEffect, useState } from "react";
import { getHealth } from "../services/mlService";

export default function ServerStatus() {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    const checkServer = async () => {
      try {
        const data = await getHealth();

        if (active) {
          setStatus(data.success ? "online" : "offline");
        }
      } catch {
        if (active) setStatus("offline");
      }
    };

    checkServer();

    const interval = setInterval(checkServer, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const labels = {
    loading: "Conectando...",
    online: "API conectada",
    offline: "API desconectada",
  };

  return (
    <div className={`server-status ${status}`} role="status">
      <span className="status-dot"></span>
      {labels[status]}
    </div>
  );
}