import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Building,
  Map,
  MapPin,
  Home,
  Users,
  UserPlus,
  Milk,
  ClipboardCheck,
  HeartHandshake,
  Store,
} from "lucide-react";

export const ROLES = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
  STATE: "State",
  DISTRICT: "District",
  MANDAL: "Mandal",
  VILLAGE: "Village",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_HIERARCHY: Record<Role, number> = {
  [ROLES.SUPER_ADMIN]: 5,
  [ROLES.ADMIN]: 4,
  [ROLES.STATE]: 3,
  [ROLES.DISTRICT]: 2,
  [ROLES.MANDAL]: 1,
  [ROLES.VILLAGE]: 0,
};

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  requiredRoles: Role[];
};

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    requiredRoles: Object.values(ROLES),
  },
  {
    href: "/state",
    label: "State",
    icon: Building,
    requiredRoles: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.STATE],
  },
  {
    href: "/district",
    label: "District",
    icon: Map,
    requiredRoles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.STATE,
      ROLES.DISTRICT,
    ],
  },
  {
    href: "/mandal",
    label: "Mandal",
    icon: MapPin,
    requiredRoles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.STATE,
      ROLES.DISTRICT,
      ROLES.MANDAL,
    ],
  },
  {
    href: "/village",
    label: "Village",
    icon: Home,
    requiredRoles: Object.values(ROLES),
  },
  {
    href: "/milch-animals",
    label: "Milch Animals",
    icon: Milk,
    requiredRoles: Object.values(ROLES),
  },
  {
    href: "/sc-visit",
    label: "SC Visit",
    icon: ClipboardCheck,
    requiredRoles: Object.values(ROLES),
  },
  {
    href: "/beneficiary",
    label: "Beneficiary",
    icon: HeartHandshake,
    requiredRoles: Object.values(ROLES),
  },
  {
    href: "/seller",
    label: "Seller",
    icon: Store,
    requiredRoles: Object.values(ROLES),
  },
  {
    href: "/users",
    label: "Users",
    icon: Users,
    requiredRoles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.STATE,
      ROLES.DISTRICT,
      ROLES.MANDAL,
    ],
  },
  {
    href: "/users/create",
    label: "Create User",
    icon: UserPlus,
    requiredRoles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.STATE,
      ROLES.DISTRICT,
      ROLES.MANDAL,
    ],
  },
];
