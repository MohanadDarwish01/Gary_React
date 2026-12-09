
import { LocationSelector } from "./location-selector";
import { UserProfile } from "./user-profile";
import { NotificationButton } from "./notification-button";
import { LanguageSwitcher } from "../language-switcher";

export function HeaderActions({
    locale,
    dictionary,
    user,
    location,
    onLocationChange,
    notificationCount,
    onNotificationsClick,
}) {
    return (
        <div className="flex shrink-0 items-center gap-5">

            <LanguageSwitcher
                locale={locale}
                label={dictionary.actions.language}
            />


            <NotificationButton
                locale={locale}
                count={notificationCount}
                onClick={onNotificationsClick}
            />


            {user && (
                <UserProfile locale={locale} user={user} />
            )}





            <LocationSelector
                locale={locale}
                value={location}
                onChange={onLocationChange}
            />





        </div>
    );
}
