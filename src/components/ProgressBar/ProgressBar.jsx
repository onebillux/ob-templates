const ProgressBar = ({ progress }) => {
  return (
    <div className="mt-4">
      <div className="relative h-2 max-w-md overflow-hidden rounded-full">
        <div
          className="absolute h-full bg-blue-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="mt-1 text-sm text-gray-500">{`${progress}%`}</div>
    </div>
  );
};

export default ProgressBar;
