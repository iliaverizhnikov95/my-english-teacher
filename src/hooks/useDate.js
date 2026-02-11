function useDate() {
  let today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const day = today.getDate();

  return `${day < 10 ? `0${day}` : day}-${
    month <= 9 ? `0${month + 1}` : month + 1
  }-${year}`;
}

export default useDate;
