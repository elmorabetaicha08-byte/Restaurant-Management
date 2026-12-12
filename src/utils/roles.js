
export const ROLES = {
  PATRON: "patron",
  MANAGER: "manager",
  EMPLOYEE: "employee",
  CLIENT: "client"
};

export const ROLE_LABELS = {
  patron: "Patron",
  manager: "Manager",
  employee: "Employé",
  client: "Client"
};

export const PERMISSIONS = {
  dashboard: ["patron", "manager", "employee"],
  dishes: ["patron", "manager", "employee", "client"],
  reservations: ["patron", "manager", "employee", "client"],
  orders: ["patron", "manager", "employee"],
  customers: ["patron", "manager"],
  employees: ["patron"],
  inventory: ["patron", "manager", "employee"],
  tables: ["patron", "manager", "employee"],
  payments: ["patron", "manager", "client"],
  profile: ["patron", "manager", "employee", "client"],
  about: ["patron", "manager", "employee", "client"]
};
