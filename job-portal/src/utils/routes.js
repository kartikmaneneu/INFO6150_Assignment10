// Landing page for each role after login, or when visiting a page of the other role.
export function homePathFor(user) {
  return user?.type === 'admin' ? '/employees' : '/';
}
