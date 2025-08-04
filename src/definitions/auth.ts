const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
const AUTH_URL = import.meta.env.VITE_AUTH_SERVER_URL;
const FRONTEND_URL = import.meta.env.VITE_FRONTEND_URL;

console.log(CLIENT_ID);
console.log(AUTH_URL);
console.log(FRONTEND_URL);

export const authConfig = {
  clientId: CLIENT_ID,
  scope:
    "address, email, phone, profile, roles, AuthServer, IdentityService, AdministrationService, GisService, SampleNoLayerService, ControlCenterService, NotificationService, ConfigurationService, TopologyService, CessService, EmbeddedBiService, SaasService, AuditLoggingService, GdprService, FileManagementService, LanguageService, ChatService",
  authorizationEndpoint: `${AUTH_URL}/connect/authorize`,
  tokenEndpoint: `${AUTH_URL}/connect/token`,
  redirectUri: `${FRONTEND_URL}/signin-oidc`,
  onRefreshTokenExpire: (event: any) => {
    event.logIn(undefined, undefined, "redirect");
  },
  logoutEndpoint: `${AUTH_URL}/connect/logout`,
  logoutRedirect: `${FRONTEND_URL}/signout-callback-oidc`,
};

console.log(authConfig);
