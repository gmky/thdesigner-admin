export const checkAuthError = (error: any) => {
  if ([401, 403].includes(error.status)) {
    localStorage.clear();
    window.location.href = location.origin + '/auth/signin';
  }
};
