import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormattedMessage, useIntl } from 'react-intl';
import {
  ChevronLeftIcon,
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/react/20/solid';

import {
  ObBadge,
  ObButton,
  Table,
  TableCell,
  TableHead,
  TableRow,
  TableRowGroup,
} from '@/components';
import ObLayout from '@/components/Layout/ObLayout';
import ObSearch from '@/components/OBDS/CommonComponent/ObSearch';
import ObSelect from '@/components/OBDS/Select/ObSelect';
import ObForm from '@/components/OBDS/Form/Form';
import FlexBox from '@/components/OBDS/FlexBox/FlexBox';
import { DeleteConfirmationModal } from '@/components/DeleteConfirmationModal';
import { useOpenState } from '@/CustomHooks';

import { roleOptions, sampleUsers, statusOptions } from './sampleData';

const TITLE_TABS = ['Users'];
const PAGE_SIZE = 4;

/**
 * Listing page pattern — matches `component-docs/patterns/listing-page.md`.
 *
 * Page shell:
 *   ObLayout.Root (card frame + shadow + rounded-lg)
 *     ├─ back button (absolute over the orange branding strip)
 *     └─ ObLayout.TabGroup
 *         ├─ ObLayout.TabList tabList={['Users']}    ← single-pill title
 *         └─ ObLayout.TabPanels
 *             └─ .ob-spacing                         ← space-y-6
 *                 ├─ .section-header                 ← title + CTA
 *                 ├─ ObSearch                        ← optional
 *                 ├─ filter row                      ← selects + reset
 *                 └─ Table (tableFooter=pagination)
 *
 * See `ListingWithTabsPage.jsx` for the heavier "main tabs + sub tabs"
 * variant used by Products / Bundles in pricing-studio.
 */
const ListingPage = () => {
  const intl = useIntl();
  const navigate = useNavigate();

  const [searchString, setSearchString] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState(null);
  const deleteModal = useOpenState();

  const onFilterChange = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  const filtered = useMemo(() => {
    const q = searchString.trim().toLowerCase();
    return sampleUsers.filter((u) => {
      const matchQ =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q);
      const matchRole = !roleFilter || u.role === roleFilter;
      const matchStatus = !statusFilter || u.status === statusFilter;
      return matchQ && matchRole && matchStatus;
    });
  }, [searchString, roleFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetFilters = () => {
    setSearchString('');
    setRoleFilter('');
    setStatusFilter('');
    setPage(1);
  };

  const requestDelete = (user) => {
    setPendingDelete(user);
    deleteModal.handleOpen();
  };

  const confirmDelete = () => {
    // eslint-disable-next-line no-console
    console.info('[sample] deleting', pendingDelete?.id);
    deleteModal.handleClose();
    setPendingDelete(null);
  };

  return (
    <ObLayout.Root className="relative">
      {/* Back button — absolutely positioned over the orange branding strip
          so it floats to the left edge of the title pill (same convention
          pricing-studio uses for its feature-local back buttons). */}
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
            {/* Section header — title + primary CTA -------------------- */}
            <div className="section-header">
              <h2 className="heading">
                <FormattedMessage id="_Users_" defaultMessage="Users" />
              </h2>
              <FlexBox v-align="center" className="gap-3" hAlign="right">
                <ObButton
                  variant="primary"
                  onClick={() => alert('Create clicked')}
                >
                  <PlusIcon className="h-4 w-4" aria-hidden="true" />
                  <FormattedMessage id="_Create_" defaultMessage="Create" />
                </ObButton>
              </FlexBox>
            </div>

            {/* Search --------------------------------------------------- */}
            <ObSearch
              searchString={searchString}
              setSearchString={onFilterChange(setSearchString)}
              placeholder={intl.formatMessage({
                id: '_SearchItems_',
                defaultMessage: 'Search by name, email, or user id',
              })}
              slashNotRequired
            />

            {/* Filter row ---------------------------------------------- */}
            <div className="grid gap-3 md:grid-cols-3">
              <ObSelect
                label={
                  <FormattedMessage id="_RoleLabel_" defaultMessage="Role" />
                }
                value={roleFilter}
                onChange={(e) => onFilterChange(setRoleFilter)(e.target.value)}
              >
                <ObForm.Option value="">All roles</ObForm.Option>
                {roleOptions.map((o) => (
                  <ObForm.Option key={o.value} value={o.value}>
                    {o.label}
                  </ObForm.Option>
                ))}
              </ObSelect>

              <ObSelect
                label={
                  <FormattedMessage id="_Status_" defaultMessage="Status" />
                }
                value={statusFilter}
                onChange={(e) =>
                  onFilterChange(setStatusFilter)(e.target.value)
                }
              >
                <ObForm.Option value="">All statuses</ObForm.Option>
                {statusOptions.map((o) => (
                  <ObForm.Option key={o.value} value={o.value}>
                    {o.label}
                  </ObForm.Option>
                ))}
              </ObSelect>

              <FlexBox v-align="center" hAlign="right">
                <span className="mr-3 text-xs text-gray-500">
                  Showing <strong>{pageRows.length}</strong> of{' '}
                  <strong>{filtered.length}</strong>
                </span>
                <ObButton variant="plainLink" onClick={resetFilters}>
                  <FormattedMessage id="_Reset_" defaultMessage="Reset" />
                </ObButton>
              </FlexBox>
            </div>

            {/* Table ---------------------------------------------------- */}
            {filtered.length === 0 ? (
              <EmptyState onReset={resetFilters} />
            ) : (
              <Table
                tableFooter={
                  <Pagination
                    page={page}
                    totalPages={totalPages}
                    onChange={setPage}
                  />
                }
              >
                <TableHead>
                  <TableCell className="font-semibold">ID</TableCell>
                  <TableCell className="font-semibold">Name</TableCell>
                  <TableCell className="font-semibold">Email</TableCell>
                  <TableCell className="font-semibold">Role</TableCell>
                  <TableCell className="font-semibold">Status</TableCell>
                  <TableCell className="font-semibold">Last login</TableCell>
                  <TableCell className="text-right font-semibold">
                    Actions
                  </TableCell>
                </TableHead>
                <TableRowGroup>
                  {pageRows.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell>
                        <code className="text-xs text-gray-500">{u.id}</code>
                      </TableCell>
                      <TableCell>{u.name}</TableCell>
                      <TableCell>
                        <a
                          href={`mailto:${u.email}`}
                          className="text-primary hover:underline"
                        >
                          {u.email}
                        </a>
                      </TableCell>
                      <TableCell>
                        <ObBadge variant={roleVariant(u.role)} size="small">
                          {u.role}
                        </ObBadge>
                      </TableCell>
                      <TableCell>
                        <span className={`StatusBadge ${u.status}Status`}>
                          {prettyStatus(u.status)}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs text-gray-600">
                        {formatDate(u.lastLogin)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex gap-1">
                          <ObButton
                            variant="link"
                            aria-label={`Edit ${u.name}`}
                            onClick={() => alert(`Edit ${u.id}`)}
                          >
                            <PencilSquareIcon className="h-4 w-4" />
                          </ObButton>
                          <ObButton
                            variant="link"
                            aria-label={`Delete ${u.name}`}
                            className="text-red-500 hover:text-red-700"
                            onClick={() => requestDelete(u)}
                          >
                            <TrashIcon className="h-4 w-4" />
                          </ObButton>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableRowGroup>
              </Table>
            )}
          </div>
        </ObLayout.TabPanels>
      </ObLayout.TabGroup>

      <DeleteConfirmationModal
        controlState={deleteModal}
        title="Delete user?"
        saveAction={confirmDelete}
        confirmationText={
          pendingDelete
            ? `This will remove ${pendingDelete.name} (${pendingDelete.email}). This action cannot be undone.`
            : ''
        }
      />
    </ObLayout.Root>
  );
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const roleVariant = (role) =>
  ({
    Administrator: 'primary',
    Editor: 'warning',
    Viewer: 'secondary',
  })[role] ?? 'secondary';

const prettyStatus = (s) =>
  ({
    Active: 'Active',
    Inactive: 'Inactive',
    YetToStart: 'Yet to start',
    Expired: 'Expired',
  })[s] ?? s;

const formatDate = (iso) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
};

const EmptyState = ({ onReset }) => (
  <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-300 bg-white py-10 text-center">
    <div className="text-base font-semibold text-gray-700">
      No users match your filters
    </div>
    <div className="text-sm text-gray-500">
      Try clearing the filters or searching for something else.
    </div>
    <ObButton variant="secondary" onClick={onReset}>
      <FormattedMessage id="_Reset_" defaultMessage="Reset filters" />
    </ObButton>
  </div>
);

/**
 * Inline pagination. Real features use `ObPagination` from
 * `ob-ui-component-library` (see component-docs/components/ob-pagination.md) —
 * the inline version here keeps the sample dep-free.
 */
const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="FooterSticky flex items-center justify-end gap-2 text-sm">
      <ObButton
        variant="neum"
        size="small"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        <FormattedMessage id="_Previous_" defaultMessage="Previous" />
      </ObButton>
      <span className="text-xs text-gray-600">
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>
      </span>
      <ObButton
        variant="neum"
        size="small"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        <FormattedMessage id="_Next_" defaultMessage="Next" />
      </ObButton>
    </div>
  );
};

export default ListingPage;
