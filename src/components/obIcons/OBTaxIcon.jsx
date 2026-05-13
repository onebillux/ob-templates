import Icon from './OBIcon';

export default function OBTaxIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <g opacity="0.2" className={fill ?? 'fill-primary'}>
        <path d="M4 7.8c0-1.68 0-2.52.327-3.162a3 3 0 011.311-1.311C6.28 3 7.12 3 8.8 3h6.4c1.68 0 2.52 0 3.162.327a3 3 0 011.311 1.311C20 5.28 20 6.12 20 7.8V21l-2.75-2-2.5 2L12 19l-2.75 2-2.5-2L4 21V7.8z" />
      </g>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.75 8.75h.008m4.492 4.5h.008M15 8l-6 6m1.125-5.25a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.5 4.5a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 7.8c0-1.68 0-2.52.327-3.162a3 3 0 011.311-1.311C6.28 3 7.12 3 8.8 3h6.4c1.68 0 2.52 0 3.162.327a3 3 0 011.311 1.311C20 5.28 20 6.12 20 7.8V21l-2.75-2-2.5 2L12 19l-2.75 2-2.5-2L4 21V7.8z"
      />
    </Icon>
  );
}
