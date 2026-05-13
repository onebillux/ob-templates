import Icon from './OBIcon';

export default function ObSchedulerSuspendIcon({ stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 35 35"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g opacity="0.3">
          <rect
            x="4.99984"
            y="5.00002"
            width="24"
            height="24"
            rx="12.5"
            stroke="#DC6803"
            stroke-width="1.66667"
          />
        </g>
        <g opacity="0.1">
          <rect
            x="0.833333"
            y="0.833333"
            width="33.3333"
            height="33.3333"
            rx="16.6667"
            stroke="#DC6803"
            stroke-width="1.66667"
          />
        </g>
        <g clip-path="url(#clip0_198_662)">
          <path
            d="M17.4998 14.1667V17.5M17.4998 20.8334H17.5082M25.8332 17.5C25.8332 22.1024 22.1022 25.8334 17.4998 25.8334C12.8975 25.8334 9.1665 22.1024 9.1665 17.5C9.1665 12.8976 12.8975 9.16669 17.4998 9.16669C22.1022 9.16669 25.8332 12.8976 25.8332 17.5Z"
            stroke="#DC6803"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_198_662">
            <rect
              width="20"
              height="20"
              fill="white"
              transform="translate(7.5 7.5)"
            />
          </clipPath>
        </defs>
      </svg>
    </Icon>
  );
}
