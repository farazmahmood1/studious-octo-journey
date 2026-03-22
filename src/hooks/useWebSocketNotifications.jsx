import { useEffect, useRef, useCallback } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { apis } from "@/redux/apis/baseApi";

const BASE_URL = import.meta.env.VITE_SERVER_BASE_URL || "";

function deriveWsUrl(httpUrl) {
  if (!httpUrl) return null;
  try {
    const url = new URL(httpUrl);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    // Remove trailing slash
    return url.origin + "/ws/notifications";
  } catch {
    // Relative URL — derive from current page
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    return `${proto}//${window.location.host}/ws/notifications`;
  }
}

const SEVERITY_STYLES = {
  error: { icon: "\u26A0\uFE0F", style: { background: "#FEE2E2", color: "#991B1B", border: "1px solid #FECACA" } },
  warning: { icon: "\u26A0\uFE0F", style: { background: "#FEF3C7", color: "#92400E", border: "1px solid #FDE68A" } },
  info: { icon: "\u2139\uFE0F", style: { background: "#DBEAFE", color: "#1E40AF", border: "1px solid #BFDBFE" } },
};

const MAX_RECONNECT_DELAY = 30000;

export default function useWebSocketNotifications() {
  const dispatch = useDispatch();
  const wsRef = useRef(null);
  const reconnectTimer = useRef(null);
  const reconnectDelay = useRef(1000);
  const unmounted = useRef(false);

  const showToast = useCallback((payload) => {
    const severity = payload.severity || "info";
    const config = SEVERITY_STYLES[severity] || SEVERITY_STYLES.info;

    toast(
      (t) => (
        <div
          className="cursor-pointer"
          onClick={() => toast.dismiss(t.id)}
        >
          <p className="font-semibold text-sm">{payload.title}</p>
          <p className="text-xs mt-0.5 opacity-80">{payload.message}</p>
        </div>
      ),
      {
        duration: 6000,
        position: "top-right",
        icon: config.icon,
        style: config.style,
      }
    );
  }, []);

  const connect = useCallback(() => {
    if (unmounted.current) return;

    const wsUrl = deriveWsUrl(BASE_URL);
    if (!wsUrl) return;

    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      reconnectDelay.current = 1000; // reset backoff
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        if (data.type === "ping") {
          ws.send(JSON.stringify({ type: "pong" }));
          return;
        }

        if (data.type === "notification" && data.payload) {
          showToast(data.payload);
          // Invalidate Notifications cache so bell icon refreshes
          dispatch(apis.util.invalidateTags(["Notifications"]));
        }
      } catch {
        // ignore malformed messages
      }
    };

    ws.onclose = (event) => {
      wsRef.current = null;

      // Don't reconnect if auth failed or component unmounted
      if (event.code === 4001 || unmounted.current) return;

      // Exponential backoff reconnect
      reconnectTimer.current = setTimeout(() => {
        reconnectDelay.current = Math.min(reconnectDelay.current * 2, MAX_RECONNECT_DELAY);
        connect();
      }, reconnectDelay.current);
    };

    ws.onerror = () => {
      // onclose will fire after this — reconnect handled there
    };
  }, [dispatch, showToast]);

  useEffect(() => {
    unmounted.current = false;
    connect();

    return () => {
      unmounted.current = true;
      clearTimeout(reconnectTimer.current);
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [connect]);
}
