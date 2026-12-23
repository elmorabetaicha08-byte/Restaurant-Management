export const ROLE_LABELS = {
  manager: "Manager",
  client: "Client",
  employee: "Employee"
};

export const PERMISSIONS = {
  home: ["client"],
  dashboard: ["manager"],
  about: ["client"],

  dishes: ["manager"],
  menu: ["client"],
  cart: ["client"],

  reservations: ["manager", "client", "employee"],
  orders: ["manager", "client", "employee"],

  customers: ["manager"],
  employees: ["manager"],
  inventory: ["manager"],
  tables: ["manager"],

  payments: ["manager", "client"],
  reviews: ["client"],
  contact: ["client"],

  employeeDashboard: ["employee"],
  tasks: ["employee"],

  profile: ["manager", "client", "employee"]
};