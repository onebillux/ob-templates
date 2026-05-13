import Icon from './OBIcon';

export default function OBContractIcon({ fill, stroke, ...rest }) {
  return (
    <Icon className={stroke ?? 'stroke-primary'} {...rest}>
      <g opacity="0.2" className={fill ?? 'fill-primary'}>
        <path d="M14.978 16.366a3 3 0 10-5.958-.022L6 19.365l2.828 2.829 3.183-3.183 3.182 3.183 2.829-2.829-3.02-3.02-.024.022z" />
      </g>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.5 20H5a2 2 0 01-2-2V4a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2h-1.5M12 19a3 3 0 100-6 3 3 0 000 6zm0 0h.021L8.83 22.193 6 19.364l3.02-3.02M12 19l3.193 3.193 2.828-2.829-3.02-3.02M9 6h6M7 9.5h10"
      />
    </Icon>
  );
}
