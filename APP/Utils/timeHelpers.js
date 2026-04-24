export const msUntilNext8AM = () => {
  const now = new Date();

  const next8AM = new Date();
  next8AM.setHours(8, 0, 0, 0);

  // If already past 8 AM today → move to tomorrow
  if (now >= next8AM) {
    next8AM.setDate(next8AM.getDate() + 1);
  }

  return next8AM.getTime() - now.getTime();
};
