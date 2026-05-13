import { UserContext } from '@/DataStore/Context';
import { useContext } from 'react';
import { FormattedMessage } from 'react-intl';
import { Link } from 'react-router-dom';
import { ObButton } from '.';

const Footer = () => {
  const userData = useContext(UserContext);

  return (
    <footer className="footer_style">
      {userData?.branding?.showCopyRightLinks ? (
        <FormattedMessage id="_OneBillInc_" />
      ) : null}
      {userData?.branding?.showTermsAndCondition ? (
        <>
          {userData?.branding?.termOfUseUrl ? (
            <Link to={userData?.branding?.termOfUseUrl} target={'_blank'}>
              <ObButton variant="plainLink">
                <FormattedMessage id="_TermsOfUse_" />
              </ObButton>
            </Link>
          ) : (
            <ObButton variant="plainLink">
              <FormattedMessage id="_TermsOfUse_" />
            </ObButton>
          )}
          {userData?.branding?.privacyPolicyUrl ? (
            <Link to={userData?.branding?.privacyPolicyUrl} target={'_blank'}>
              <ObButton variant="plainLink">
                <FormattedMessage id="_PrivacyPolicy_" />
              </ObButton>
            </Link>
          ) : (
            <ObButton variant="plainLink">
              <FormattedMessage id="_PrivacyPolicy_" />
            </ObButton>
          )}
        </>
      ) : null}
    </footer>
  );
};

export default Footer;
