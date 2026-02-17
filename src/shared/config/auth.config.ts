export const authConfig = () => ({
  password: {
    saltRounds: parseInt(process.env.PASSWORD_SALT_ROUNDS ?? '10', 10),
  },
});
