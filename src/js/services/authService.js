export function getCurrentUser() {
  const user = localStorage.getItem('currentUser');

  if (user) {
    return JSON.parse(user);
  }

  return null;
}

export function logout() {
  localStorage.removeItem('currentUser');

  window.location.reload();
}
