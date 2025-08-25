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
      // window.location.href = "/login";
      console.log("error");
    }
    if (response?.status === 403) {
      window.location.href = "/unauthorized"; // or navigate() if inside React
    } else if (response?.status === 404) {
      // window.location.href = "/not-found";
    } else if (response?.status === 500) {
      window.location.href = "/server-error";
    } else {
      throw response;
      // return response;
    }
  }
};
