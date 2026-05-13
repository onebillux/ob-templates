export default function OBStartsWithIcon({ ...rest }) {
  return (
    <svg
      width={24}
      height={16}
      viewBox="0 0 24 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path
        d="M20 2H4a2 2 0 00-2 2v8a2 2 0 002 2h16v1H4a3 3 0 01-3-3V4a3 3 0 013-3h16v1z"
        fill="#343747"
        fillOpacity={0.75}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.081 12H12L9.102 4H7.898L5 12h.919a.359.359 0 00.254-.094.53.53 0 00.142-.206l.609-1.767h3.147l.61 1.767a.582.582 0 00.146.217.375.375 0 00.254.083zM8.746 6.078L9.751 9H7.25l1.005-2.917c.037-.11.078-.239.122-.383a6.41 6.41 0 00.121-.483c.085.348.168.635.25.86z"
        fill="#343747"
        fillOpacity={0.75}
      />
      <path
        d="M19 4.483a.677.677 0 01-.035.217.86.86 0 01-.087.2l-3.924 6.05h3.97V12H13.4v-.511c0-.07.01-.135.03-.195a.827.827 0 01.082-.177l3.94-6.067h-3.833V4H19v.483z"
        fill="#343747"
        fillOpacity={0.75}
      />
    </svg>
  );
}
