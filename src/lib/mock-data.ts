import type { Role } from "./constants";
import { ROLES } from "./constants";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone: string;
  state: string;
  district: string;
  mandal: string;
  village: string;
  password?: string;
}

export const MOCK_USERS: User[] = [
  {
    id: "1",
    name: "Super Admin",
    email: "superadmin@test.com",
    password: "password",
    role: ROLES.SUPER_ADMIN,
    phone: "123-456-7890",
    state: "N/A",
    district: "N/A",
    mandal: "N/A",
    village: "N/A",
  },
  {
    id: "2",
    name: "Admin User",
    email: "admin@test.com",
    password: "password",
    role: ROLES.ADMIN,
    phone: "123-456-7890",
    state: "N/A",
    district: "N/A",
    mandal: "N/A",
    village: "N/A",
  },
  {
    id: "3",
    name: "State User",
    email: "state@test.com",
    password: "password",
    role: ROLES.STATE,
    phone: "123-456-7890",
    state: "State A",
    district: "N/A",
    mandal: "N/A",
    village: "N/A",
  },
  {
    id: "4",
    name: "District User",
    email: "district@test.com",
    password: "password",
    role: ROLES.DISTRICT,
    phone: "123-456-7890",
    state: "State A",
    district: "District X",
    mandal: "N/A",
    village: "N/A",
  },
  {
    id: "5",
    name: "Mandal User",
    email: "mandal@test.com",
    password: "password",
    role: ROLES.MANDAL,
    phone: "123-456-7890",
    state: "State A",
    district: "District X",
    mandal: "Mandal P",
    village: "N/A",
  },
  {
    id: "6",
    name: "Village User",
    email: "village@test.com",
    password: "password",
    role: ROLES.VILLAGE,
    phone: "123-456-7890",
    state: "State A",
    district: "District X",
    mandal: "Mandal P",
    village: "Village 1",
  },
];


export const DASHBOARD_STATS = [
    { name: "Milch Animals", value: 1250, change: "+12.5%", changeType: "positive" },
    { name: "SC Visits", value: 850, change: "+5.2%", changeType: "positive" },
    { name: "Beneficiaries", value: 3400, change: "-1.8%", changeType: "negative" },
    { name: "Sellers", value: 275, change: "+8.0%", changeType: "positive" },
];

export const MONTHLY_DATA = [
    { month: "Jan", beneficiaries: 400, animals: 240 },
    { month: "Feb", beneficiaries: 300, animals: 139 },
    { month: "Mar", beneficiaries: 200, animals: 980 },
    { month: "Apr", beneficiaries: 278, animals: 390 },
    { month: "May", beneficiaries: 189, animals: 480 },
    { month: "Jun", beneficiaries: 239, animals: 380 },
    { month: "Jul", beneficiaries: 349, animals: 430 },
];
