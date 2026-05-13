import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import {
  ChevronLeftIcon,
  EyeIcon,
  PencilSquareIcon,
  PlusIcon,
} from '@heroicons/react/20/solid';

import {
  ObBadge,
  ObButton,
  ObInput,
  ObModal,
  ObSlider,
  Table,
  TableCell,
  TableHead,
  TableRow,
  TableRowGroup,
} from '@/components';
import ObLayout from '@/components/Layout/ObLayout';
import ObForm from '@/components/OBDS/Form/Form';
import ObSelect from '@/components/OBDS/Select/ObSelect';
import ObTextArea from '@/components/OBDS/TextArea/ObTextArea';
import FlexBox from '@/components/OBDS/FlexBox/FlexBox';
import { useOpenState } from '@/CustomHooks';


const TITLE_TABS = ['Overlays'];

const RECORDS = [
  {
    id: 'REC-1001',
    title: 'Weekly billing run',
    owner: 'Alice',
    status: 'Active',
    note: 'Runs every Monday at 03:00 UTC.',
  },
  {
    id: 'REC-1002',
    title: 'Monthly reconciliation',
    owner: 'Ben',
    status: 'Active',
    note: 'Cross-checks partner invoices against orders.',
  },
  {
    id: 'REC-1003',
    title: 'Q4 promo cleanup',
    owner: 'Cara',
    status: 'Inactive',
    note: 'One-off job to retire legacy promo codes.',
  },
];

/**
 * Overlay-child layout pattern.
 *
 * Same `ObLayout.Root` shell as a regular listing, but secondary actions
 * (view detail, create) open as OVERLAYS on top of the parent — not as
 * separate full-page routes.
 *
 *   - "View" opens `ObSlider` (right-side drawer): good for read-only
 *     detail panels that shouldn't take you off the list.
 *   - "Create" opens `ObModal` (centered dialog): good for short forms
 *     that should feel disposable/cancel-able.
 *
 * Pattern reference: pricing-studio's Products `ViewProductSlider` and
 * Categories/UOM quick-add modals. Use this pattern whenever the user
 * would lose context by navigating away from the list.
 */
const OverlayChildLayoutPage = () => {
  const navigate = useNavigate();

  const detailDrawer = useOpenState();
  const createModal = useOpenState();
  const [detail, setDetail] = useState(null);

  const openDetail = (record) => {
    setDetail(record);
    detailDrawer.handleOpen();
  };

  const openCreate = () => createModal.handleOpen();

  const handleCreateSubmit = (close) => {
    // eslint-disable-next-line no-console
    console.info('[sample] create submitted');
    close();
  };

  return (
    <ObLayout.Root className="relative">
      <ObButton
        variant="plainLink"
        className="absolute left-3 top-1.5 z-10 inline-flex items-center gap-1 !text-white"
        onClick={() => navigate('/samples')}
      >
        <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
        <FormattedMessage id="_Back_" defaultMessage="Back" />
      </ObButton>

      <ObLayout.TabGroup selectedIndex={0}>
        <ObLayout.TabList tabList={TITLE_TABS} />

        <ObLayout.TabPanels className="p-4">
          <div className="ob-spacing">
            <div className="section-header">
              <div>
                <h2 className="heading">Scheduled Jobs</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Detail view opens in a drawer (`ObSlider`); create opens in
                  a modal (`ObModal`). Neither pushes a new route.
                </p>
              </div>
              <ObButton variant="primary" onClick={openCreate}>
                <PlusIcon className="h-4 w-4" /> Create
              </ObButton>
            </div>

            <Table>
              <TableHead>
                <TableCell className="font-semibold">ID</TableCell>
                <TableCell className="font-semibold">Title</TableCell>
                <TableCell className="font-semibold">Owner</TableCell>
                <TableCell className="font-semibold">Status</TableCell>
                <TableCell className="text-right font-semibold">
                  Actions
                </TableCell>
              </TableHead>
              <TableRowGroup>
                {RECORDS.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>
                      <code className="text-xs text-gray-500">{r.id}</code>
                    </TableCell>
                    <TableCell>{r.title}</TableCell>
                    <TableCell>{r.owner}</TableCell>
                    <TableCell>
                      <ObBadge
                        variant={r.status === 'Active' ? 'success' : 'secondary'}
                        size="small"
                      >
                        {r.status}
                      </ObBadge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex gap-1">
                        <ObButton
                          variant="link"
                          aria-label={`View ${r.id}`}
                          onClick={() => openDetail(r)}
                        >
                          <EyeIcon className="h-4 w-4" />
                        </ObButton>
                        <ObButton
                          variant="link"
                          aria-label={`Edit ${r.id}`}
                          onClick={() => openDetail(r)}
                        >
                          <PencilSquareIcon className="h-4 w-4" />
                        </ObButton>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableRowGroup>
            </Table>
          </div>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>

      {/* ------------------------------------------------------------------
           Detail drawer (`ObSlider`) — parent list stays visible behind it.
         ------------------------------------------------------------------ */}
      <ObSlider
        controlState={detailDrawer}
        title={
          <span className="p-4 font-display text-base font-semibold">
            {detail?.title ?? 'Detail'}
          </span>
        }
        size="md"
      >
        {detail && (
          <div className="space-y-3 p-4 text-sm">
            <Field label="ID">
              <code>{detail.id}</code>
            </Field>
            <Field label="Owner">{detail.owner}</Field>
            <Field label="Status">
              <ObBadge
                variant={detail.status === 'Active' ? 'success' : 'secondary'}
                size="small"
              >
                {detail.status}
              </ObBadge>
            </Field>
            <Field label="Notes">{detail.note}</Field>
          </div>
        )}
      </ObSlider>

      {/* ------------------------------------------------------------------
           Create modal (`ObModal`).
         ------------------------------------------------------------------ */}
      <ObModal
        controlState={createModal}
        title="Create scheduled job"
        onClickSubmit={handleCreateSubmit}
        submitButtonChildren="Create"
        closeButtonChildren="Cancel"
      >
        <div className="space-y-4">
          <ObForm.Root required>
            <ObForm.Label>Title</ObForm.Label>
            <ObInput placeholder="Weekly billing run" />
          </ObForm.Root>
          <ObSelect label="Owner">
            <ObForm.Option value="">Choose owner…</ObForm.Option>
            <ObForm.Option value="alice">Alice</ObForm.Option>
            <ObForm.Option value="ben">Ben</ObForm.Option>
            <ObForm.Option value="cara">Cara</ObForm.Option>
          </ObSelect>
          <ObTextArea label="Notes" rows={3} />
        </div>
      </ObModal>
    </ObLayout.Root>
  );
};

const Field = ({ label, children }) => (
  <FlexBox v-align="center" className="gap-2">
    <span className="w-24 shrink-0 text-xs uppercase tracking-wide text-gray-500">
      {label}
    </span>
    <span className="flex-1 text-gray-800">{children}</span>
  </FlexBox>
);

export default OverlayChildLayoutPage;
