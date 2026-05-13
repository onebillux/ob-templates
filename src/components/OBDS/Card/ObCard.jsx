import useElementCheck from '@/CustomHooks/useElementCheck';
import { cx } from 'class-variance-authority';
import './card.scss';

const Card = () => {
  let parentId;
  const Root = ({ children, className, id }) => {
    parentId = id;
    return (
      <div
        id={id || 'card-root'}
        className={cx('ob-card-medium w-full', className)}
      >
        {children}
      </div>
    );
  };
  const Header = ({ children, id, className }) => {
    useElementCheck(
      !!children,
      parentId || 'card-root',
      id || 'card-header',
      'prev'
    );

    return (
      <div id={id || 'card-header'} className={cx('p-2', className)}>
        {children}
      </div>
    );
  };
  const Body = ({ children, id, className }) => {
    useElementCheck(!!children, parentId || 'card-root', id || 'card-body');
    return (
      <div id={id || 'card-body'} className={cx('px-2 py-1', className)}>
        {children}
      </div>
    );
  };
  const Footer = ({ children, id, className }) => {
    useElementCheck(
      !!children,
      parentId || 'card-root',
      id || 'card-footer',
      'next'
    );
    return (
      <div id={id || 'card-footer'} className={cx('p-2', className)}>
        {children}
      </div>
    );
  };
  return Object.freeze({ Root, Header, Body, Footer });
};
const ObCard = Card();
export default ObCard;
