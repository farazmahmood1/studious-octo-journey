import { convertToSeconds } from "@/lib/utils";
import { useEffect, useState } from "react";

// Countdown Timer Component
const CountdownTimer = ({ timeString, className = "" }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const totalSeconds = convertToSeconds(timeString);

    if (totalSeconds <= 0) {
      setIsExpired(true);
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }

    setIsExpired(false);
    let remainingSeconds = totalSeconds;

    const interval = setInterval(() => {
      remainingSeconds -= 1;

      if (remainingSeconds <= 0) {
        setIsExpired(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(interval);
        return;
      }

      const days = Math.floor(remainingSeconds / (24 * 60 * 60));
      const hours = Math.floor((remainingSeconds % (24 * 60 * 60)) / (60 * 60));
      const minutes = Math.floor((remainingSeconds % (60 * 60)) / 60);
      const seconds = remainingSeconds % 60;

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    // Initial calculation
    const days = Math.floor(remainingSeconds / (24 * 60 * 60));
    const hours = Math.floor((remainingSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((remainingSeconds % (60 * 60)) / 60);
    const seconds = remainingSeconds % 60;
    setTimeLeft({ days, hours, minutes, seconds });

    return () => clearInterval(interval);
  }, [timeString]);

  const formatTime = () => {
    if (isExpired) {
      return <span className="text-red-600 font-bold">EXPIRED</span>;
    }

    const { days, hours, minutes, seconds } = timeLeft;

    if (days > 0) {
      return `${hours}:${minutes}:${seconds}`;
    } else if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, "0")}:${String(
        seconds
      ).padStart(2, "0")}`;
    } else {
      return `${minutes}:${String(seconds).padStart(2, "0")}`;
    }
  };

  const getUrgencyColor = () => {
    if (isExpired) return "text-red-600 bg-red-50 border-red-200";
    if (timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes < 30)
      return "text-red-600 bg-red-50 border-red-200";
    if (timeLeft.days === 0 && timeLeft.hours < 2)
      return "text-orange-600 bg-orange-50 border-orange-200";
    if (timeLeft.days === 0 && timeLeft.hours < 6)
      return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-gray-900 bg-gray-50 border-gray-200";
  };

  return (
    <span
      className={`px-2 py-1 rounded text-xs font-medium border ${getUrgencyColor()} ${className}`}
    >
      {formatTime()}
    </span>
  );
};

export default CountdownTimer;
