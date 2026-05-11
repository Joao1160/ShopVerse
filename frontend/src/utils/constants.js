// Roles match backend PascalCase lowercased for comparison
export const ROLES = {
  CUSTOMER: 'customer',
  VENDOR:   'vendor',
  ADMIN:    'admin',
}

export const ORDER_STATUS = {
  PENDING:    'pending',
  PROCESSING: 'processing',
  SHIPPED:    'shipped',
  DELIVERED:  'delivered',
  CANCELLED:  'cancelled',
}

export const PRODUCT_STATUS = {
  PENDING:  'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
}

export const THEME = {
  DARK:  'dark',
  LIGHT: 'light',
}

export const SOCKET_EVENTS = {
  ORDER_NEW:       'order:new',
  PRODUCT_APPROVED:'product:approved',
  NOTIFICATION:    'notification',
}

export const ADMIN_ACTIONS = {
  APPROVE:    'approve',
  REJECT:     'reject',
  ACTIVATE:   'activate',
  DEACTIVATE: 'deactivate',
}
