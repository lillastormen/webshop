export const createFakeSession = () => {
  const nowInSeconds = Math.floor(Date.now() / 1000);

  return {
    access_token: "fake-access-token",
    refresh_token: "fake-refresh-token",
    token_type: "bearer",
    expires_in: 3600,
    expires_at: nowInSeconds + 3600,
    user: {
      id: "00000000-0000-0000-0000-000000000000",
      aud: "authenticated",
      role: "authenticated",
      email: "admin@test.com",
    },
  };
};
