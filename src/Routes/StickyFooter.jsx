import { cx } from 'class-variance-authority';
import './StickyFooter.scss';

/**
 * Sticky footer wrapper used by create/update pages.
 *
 * The `.FooterSticky` base styles live in `src/index.scss` (backdrop blur,
 * rounded-b-lg, border-t). This component adds the decorative color strip
 * that pricing-studio uses above the footer to draw the eye to the sticky
 * action bar (Save / Cancel / etc.).
 *
 * Source: `pricing-studio/src/Routes/StickyFooter.jsx`
 *
 * Usage:
 *   <StickyFooter>
 *     <FlexBox hAlign="right" className="gap-3 px-6 py-3">
 *       <ObButton variant="neum">Cancel</ObButton>
 *       <ObButton variant="primary">Save</ObButton>
 *     </FlexBox>
 *   </StickyFooter>
 */
const StickyFooter = ({ children, className = '' }) => {
  return (
    <div className={cx('FooterSticky', className)}>
      <div className="colorStripWrapper">
        <div className="colorStripWrapper-group">
          <div className="csw-line1" />
          <div className="csw-line2" />
        </div>
      </div>
      {children}
    </div>
  );
};

export default StickyFooter;
