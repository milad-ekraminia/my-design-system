export const handleResponse = (response: any): any => {
  if (
    response?.status === 200 ||
    response?.status === 204 ||
    response?.status === 201
  ) {
    return response.data;
  } else {
    if (response?.status === 401) {
      // Redirect to login
      window.location.href = "/signin-oidc";
    } else {
      throw response;
      // return response;
    }
  }
};
