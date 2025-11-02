export const saveUser = (user) => {
  localStorage.setItem("bx_user", JSON.stringify(user));
};
export const getUser = () => {
  const data = localStorage.getItem("bx_user");
  return data ? JSON.parse(data) : null;
};
export const logout = () => {
  localStorage.removeItem("bx_user");
};
