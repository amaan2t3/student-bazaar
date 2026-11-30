import React from 'react';

const iconProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const CartIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="M3.5 4h2l1.7 10.1a2 2 0 0 0 2 1.7h7.9a2 2 0 0 0 1.9-1.4L21 7H6.2" />
    <circle cx="9.5" cy="19" r="1" />
    <circle cx="17.5" cy="19" r="1" />
  </svg>
);

export const HeartIcon = ({ className = 'h-4 w-4', filled = false }) => (
  <svg
    {...iconProps}
    className={className}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
  >
    <path d="M20.8 8.7c0 5.4-8.8 10.2-8.8 10.2S3.2 14.1 3.2 8.7A4.7 4.7 0 0 1 12 6.3a4.7 4.7 0 0 1 8.8 2.4Z" />
  </svg>
);

export const SearchIcon = ({ className = 'h-4 w-4' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <circle cx="10.8" cy="10.8" r="6.8" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);

export const BookOpenIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
    <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5v-16Z" />
  </svg>
);

export const PencilIcon = ({ className = 'h-4 w-4' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="m4 20 4.2-.8L19.5 7.9a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z" />
    <path d="m14.8 6.2 3 3" />
  </svg>
);

export const TrashIcon = ({ className = 'h-4 w-4' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="M4 7h16M10 11v5M14 11v5M6 7l1 13h10l1-13M9 7V4h6v3" />
  </svg>
);

export const XIcon = ({ className = 'h-4 w-4' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const ImageIcon = ({ className = 'h-4 w-4' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="8.5" cy="9" r="1.5" />
    <path d="m4 17 4.5-4 3.2 2.8 2.4-2.2L20 17" />
  </svg>
);

export const FileTextIcon = ({ className = 'h-4 w-4' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v5h4M9 13h6M9 17h6" />
  </svg>
);

export const DashboardIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

export const FolderIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z" />
    <path d="M3.5 10h17" />
  </svg>
);

export const PlusIcon = ({ className = 'h-4 w-4' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const UsersIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <circle cx="9" cy="8" r="3" />
    <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17 14a4.5 4.5 0 0 1 3.5 4.5" />
  </svg>
);

export const CreditCardIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 10h18M7 15h3" />
  </svg>
);

export const MessageIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
    <path d="M7 10h10M7 13h6" />
  </svg>
);

export const SettingsIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3" />
    <path d="m19 15 1.2 1.2-2 2L17 17M9 19l-1.2 1.2-2-2L7 17M5 9 3.8 7.8l2-2L7 7M15 5l1.2-1.2 2 2L17 7M5 12H3m18 0h-2M12 5V3m0 18v-2" />
  </svg>
);

export const ArrowRightIcon = ({ className = 'h-4 w-4' }) => (
  <svg {...iconProps} className={className} viewBox="0 0 24 24">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const RequiredIcon = () => (
  <svg
    className="inline-block h-2.5 w-2.5 text-red-500"
    viewBox="0 0 10 10"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M4.1 0h1.8l-.2 3.1 2.8-1.3.9 1.6-3 1.2 2.2 2.1-1.3 1.3L5 5.7 2.7 8 1.4 6.7l2.2-2.1-3-1.2.9-1.6 2.8 1.3L4.1 0Z" />
  </svg>
);

export default {
  CartIcon, HeartIcon, SearchIcon, BookOpenIcon, PencilIcon, TrashIcon, XIcon,
  ImageIcon, FileTextIcon, DashboardIcon, FolderIcon, PlusIcon, UsersIcon,
  CreditCardIcon, MessageIcon, SettingsIcon, ArrowRightIcon, RequiredIcon
};
