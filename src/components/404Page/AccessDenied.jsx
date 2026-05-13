import { FormattedMessage } from 'react-intl';
import { useNavigate } from 'react-router';

const AccessDenied = () => {
  const navigate = useNavigate();
  return (
    <div className="flex justify-center">
      <div className="mt-32 flex w-full items-center">
        <div className="container flex flex-col items-center justify-between px-5 text-gray-700 md:flex-row">
          <div className="mx-8 w-full space-y-2 text-base lg:w-1/2">
            <p className="mb-8 text-2xl font-light leading-normal md:text-3xl">
              <FormattedMessage id="_AccessDenied_" />
            </p>
            <p>
              <FormattedMessage id="_NoAccess_" />
            </p>
            <p>
              <FormattedMessage id="_ContactAdministrator_" />
            </p>
          </div>
          <div className="mx-5 my-12 w-full lg:flex lg:w-1/2 lg:justify-end">
            <img
              src="https://user-images.githubusercontent.com/43953425/166269493-acd08ccb-4df3-4474-95c7-ad1034d3c070.svg"
              className=""
              alt="Page not found"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;
