"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MdNotifications } from "react-icons/md";
import { getUnseenMessageCount } from "@/lib/actions/messageActions";

/**
 * MessageBell shows a bell icon with a counter badge that displays the number
 * of new (unseen) contact-form messages. Clicking it opens the admin login
 * page (/admin).
 */
export default function MessageBell() {
  const router = useRouter();
  const [count, setCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    getUnseenMessageCount().then((result) => {
      if (mounted && result.success) {
        setCount(result.count);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleClick = () => {
    router.push("/admin");
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={count > 0 ? `${count} new messages` : "Messages"}
      title={count > 0 ? `${count} new messages` : "Messages"}
      className="relative p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-accent"
    >
      <MdNotifications className="w-5 h-5 text-accent" aria-hidden="true" />
      {count > 0 && (
        <span
          className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-background"
          aria-live="polite"
        >
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}
