const formatDuration = (totalMinutes: number): string => {
  if (totalMinutes === 0) {
    return "0h";
  }

  if (totalMinutes < 60) {
    return `${totalMinutes}m`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  return `${hours}h${remainingMinutes ? ` ${remainingMinutes}m` : ""}`;
};

export default formatDuration;
