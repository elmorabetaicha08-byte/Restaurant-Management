
export const ROLES = {
  MANAGER: "manager",
  EMPLOYEE: "employee",
  CLIENT: "client"
};

export const ROLE_LABELS = {
  manager: "Manager",
  employee: "Employé",
  client: "Client"
};

export const PERMISSIONS = {
  home: ["client"],
  dashboard: ["manager", "employee"],
  dishes: ["manager", "employee", "client"],
  reservations: ["manager", "employee", "client"],
  orders: ["manager", "employee"],
  customers: ["manager"],
  employees: ["manager"],
  inventory: ["manager", "employee"],
  tables: ["manager", "employee"],
  payments: ["manager", "client"],
  profile: ["manager", "employee", "client"],
  about: ["manager", "employee", "client"]
};
