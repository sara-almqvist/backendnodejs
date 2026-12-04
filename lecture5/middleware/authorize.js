import { permissions } from '../rbac/roles.js';

//kontrollera om rollen har rättighet att utföra en specifik action
//OBS requireAuth måste köras före denna middleware
export function authorize(action) {
  return (req, res, next) => {
    const allowed = permissions[req.user.role] ?? [];

    if (!allowed.includes(action)) {
      return res.status(403).json({ error: 'Ingen behörighet' });
    }
    next();
  };
}
