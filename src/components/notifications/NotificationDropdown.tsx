import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export const NotificationDropdown: React.FC = () => {
    const { notifications, markAsRead } = useContext(AppContext) ?? { notifications: [], markAsRead: () => undefined };

    return (
        <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-lg z-50">
            <div className="p-4 text-white font-semibold">Notifications</div>
            <div className="max-h-60 overflow-y-auto">
                {notifications.length === 0 ? (
                    <div className="p-4 text-gray-400">No new notifications</div>
                ) : (
                    notifications.map((notification, index) => (
                        <button
                            key={notification.id ?? `${notification.message}-${index}`}
                            onClick={() => markAsRead(notification.id ?? notification.message)}
                            className="block w-full border-b border-gray-700 bg-gray-800 px-4 py-3 text-left text-gray-200 hover:bg-gray-700"
                        >
                            {notification.message}
                        </button>
                    ))
                )}
            </div>
        </div>
    );
};

export default NotificationDropdown;