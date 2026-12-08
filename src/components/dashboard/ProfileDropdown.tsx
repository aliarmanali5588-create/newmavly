import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BookOpen, Bug, LogOut, Settings, UserPlus } from 'lucide-react';
import { type AccountProfileState, type DashboardRoute } from './dashboardData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  activeRoute: DashboardRoute;
  userProfile: AccountProfileState;
  onNavigateDashboard: (route: DashboardRoute) => void;
  onNavigateExternalRoute: (path: string) => void;
  onShowPhaseNotice: (message: string) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export const ProfileDropdown: React.FC<ProfileDropdownProps> = ({
  isOpen,
  onClose,
  activeRoute,
  userProfile,
  onNavigateDashboard,
  onNavigateExternalRoute,
  onShowPhaseNotice,
  triggerRef,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        triggerRef.current?.focus();
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [isOpen, onClose, triggerRef]);

  const menuItems = [
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      isActive: activeRoute.startsWith('/dashboard/settings/'),
      action: () => {
        onClose();
        onNavigateDashboard('/dashboard/settings/account');
      },
    },
    {
      id: 'bug',
      label: 'Report a Bug',
      icon: Bug,
      isActive: false,
      action: () => {
        onClose();
        onShowPhaseNotice(
          'Bug reporting is not connected in this frontend-only preview.'
        );
      },
    },
    {
      id: 'invite',
      label: 'Invite Friends',
      icon: UserPlus,
      isActive: activeRoute === '/dashboard/invite',
      action: () => {
        onClose();
        onNavigateDashboard('/dashboard/invite');
      },
    },
    {
      id: 'docs',
      label: 'Documentation',
      icon: BookOpen,
      isActive: activeRoute === '/dashboard/docs',
      action: () => {
        onClose();
        onNavigateDashboard('/dashboard/docs');
      },
    },
    {
      id: 'signout',
      label: 'Sign Out',
      icon: LogOut,
      isActive: false,
      action: () => {
        onClose();
        onNavigateExternalRoute('/login');
      },
    },
  ] as const;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          role="menu"
          aria-label="Account menu"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16, ease: easeMinimal }}
          className="absolute bottom-full left-3 right-3 z-50 mb-2 min-w-[228px] rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-1.5 shadow-[0_14px_34px_-16px_rgba(24,28,25,0.16)]"
        >
          {/* User Identity */}
          <div className="flex items-center gap-2.5 border-b border-[rgba(24,28,25,0.08)] px-2.5 py-2.5">
            {userProfile.avatarDataUrl ? (
              <img
                src={userProfile.avatarDataUrl}
                alt={userProfile.name}
                className="h-8 w-8 shrink-0 rounded-full border border-[rgba(24,28,25,0.10)] object-cover"
              />
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DEE5DD] text-[12px] font-semibold text-[#181C19]">
                {userProfile.initials}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-[13px] font-semibold text-[#181C19]">
                  {userProfile.name}
                </p>
              </div>
              <p className="truncate text-[11.5px] text-[#778078]">
                {userProfile.email}
              </p>
            </div>
          </div>

          {/* Menu Actions */}
          <div className="py-1">
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              const isSignOut = item.id === 'signout';
              return (
                <React.Fragment key={item.id}>
                  {isSignOut && (
                    <div className="my-1 border-t border-[rgba(24,28,25,0.08)]" />
                  )}
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    role="menuitem"
                    onClick={item.action}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium transition-colors duration-150 focus:outline-none focus-visible:bg-[#DEE5DD]/55 focus-visible:text-[#181C19] ${
                      item.isActive
                        ? 'bg-[#DEE5DD]/65 text-[#181C19]'
                        : 'text-[#424A43] hover:bg-[#DEE5DD]/45 hover:text-[#181C19]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        item.isActive ? 'text-[#576A5A]' : 'text-[#778078]'
                      }`}
                      strokeWidth={1.75}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
