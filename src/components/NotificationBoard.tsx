import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import apiClient from "./utils/apiclient";

export default function CollectorNotifications({ userId }: { userId: number }) {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    // Fetch existing notifications
    async function fetchData() {
      try {
        const res = await apiClient.get("/notifications");
        if (Array.isArray(res.data)) {
          setNotifications(res.data);
        } else {
          setNotifications([res.data]);
        }
      } catch (error: any) {
        console.error(error?.response?.data || error.message);
      }
    }

    fetchData();

    // Connect to socket server
    const socket = io("http://localhost:3001");

    // Join collector-specific room
    socket.emit("joinRoom", `collector-${userId}`);

    // Listen for new waste reports
    socket.on("waste.reported", (data: any) => {
      console.log("New waste reported:", data);
      setNotifications((prev) => [data, ...prev]);

      // Play notification sound
      const audio = new Audio("/notification.mp3");
      audio.play().catch((err) => console.warn("Audio playback blocked:", err));
    });

    return () => {
      socket.disconnect();
    };
  }, [userId]);

  return (
    <div className="p-4">
      {notifications.length === 0 && <p>No new reports.</p>}
      <ul>
        {notifications.map((n, index) => (
          <div
            key={n.id || index}
            className="mb-4 p-3 rounded-lg shadow bg-gray-50"
          >
            <p className="font-bold text-green-500">{n.title}</p>
            <p>{n.message}</p>
            <p>
              Kindly check{" "}
              <a
                className="text-blue-500 underline"
                href="/collectorcitycollections"
              >
                collections
              </a>
            </p>
          </div>
        ))}
      </ul>
    </div>
  );
}
