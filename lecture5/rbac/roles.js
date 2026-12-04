const user = ['read'];
const admin = [...user, 'update', 'create', 'delete'];

export const permissions = {
  user,
  admin,
};

export const ROLES = Object.keys(permissions);
