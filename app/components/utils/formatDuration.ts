const formatDuration = (time: number) => {
  if (time === 0) {
    return "0h";
  }

  if (time < 60) {
    return `${time}m`;
  }

  const hour = Math.floor(time / 60);
  const minute = time % 60;

  return `${hour}h ${minute ? `${minute}m` : ""}`;
};

export default formatDuration;
