const useIdGenerator = () => {
  const idGenerator = (start) => {
    const id = `${start ? start : ''}${(Math.random(100) * 100).toFixed()}${(
      Math.random(100) * 100
    ).toFixed()}`;
    return id;
  };
  return idGenerator;
};

export default useIdGenerator;
