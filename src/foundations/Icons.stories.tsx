import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button/Button';
import { IconButton } from '../components/IconButton/IconButton';
import { Row } from '../components/Row/Row';
import { Stack } from '../components/Stack/Stack';
import * as icons from '../shared/icons';
import './Icons.css';

const meta = {
  title: 'Foundations/Icons',
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      description: {
        component:
          'Outline icons from [Lucide](https://lucide.dev/icons), named after the job they do. Import them from `src/shared/icons`, such as `<SearchIcon />`. They take their colour from the text around them.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type IconName = keyof typeof icons;

const groups = {
  Navigation: [
    'CloseIcon',
    'ChevronUpIcon',
    'ChevronDownIcon',
    'ChevronLeftIcon',
    'ChevronRightIcon',
    'ArrowUpIcon',
    'ArrowDownIcon',
    'ArrowLeftIcon',
    'ArrowRightIcon',
    'SortIcon',
    'MoreIcon',
    'MenuIcon',
    'HomeIcon',
    'ExternalLinkIcon',
  ],
  Actions: [
    'SearchIcon',
    'AddIcon',
    'RemoveIcon',
    'CheckIcon',
    'EditIcon',
    'DeleteIcon',
    'CopyIcon',
    'SaveIcon',
    'UndoIcon',
    'RefreshIcon',
    'DownloadIcon',
    'UploadIcon',
    'ShareIcon',
    'PrintIcon',
    'FilterIcon',
    'SettingsIcon',
    'ShowIcon',
    'HideIcon',
    'LogInIcon',
    'LogOutIcon',
  ],
  Status: [
    'InfoIcon',
    'SuccessIcon',
    'WarningIcon',
    'ErrorIcon',
    'HelpIcon',
    'NotificationIcon',
    'LockIcon',
    'UnlockIcon',
    'ClockIcon',
  ],
  'People and contact': [
    'UserIcon',
    'UsersIcon',
    'MailIcon',
    'PhoneIcon',
    'MessageIcon',
    'CalendarIcon',
    'LocationIcon',
  ],
  'Files and media': [
    'FileIcon',
    'DocumentIcon',
    'FolderIcon',
    'ImageIcon',
    'AttachmentIcon',
    'LinkIcon',
    'CameraIcon',
  ],
  Shopping: [
    'CartIcon',
    'PackageIcon',
    'DeliveryIcon',
    'CardIcon',
    'TagIcon',
    'GiftIcon',
    'ReceiptIcon',
    'HeartIcon',
    'StarIcon',
    'BookmarkIcon',
  ],
} satisfies Record<string, IconName[]>;

// Fails the type check if an icon is missing from the groups above.
type Missing = Exclude<IconName, (typeof groups)[keyof typeof groups][number]>;
const everyIconIsShown: [Missing] extends [never] ? true : Missing = true;
void everyIconIsShown;

/** Every icon, with the name to import. */
export const AllIcons: Story = {
  name: 'All icons',
  render: () => (
    <div className="icons">
      {Object.entries(groups).map(([group, names]) => (
        <section key={group}>
          <h2 className="icons__group">{group}</h2>
          <ul className="icons__grid">
            {names.map((name) => {
              const Icon = icons[name];
              return (
                <li className="icons__item" key={name}>
                  <Icon size="large" />
                  <code className="icons__name">{name}</code>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  ),
};

/** Small is 16px, medium is 20px and large is 24px. Medium is the default. */
export const Sizes: Story = {
  render: () => (
    <div className="icons__row">
      <icons.CalendarIcon size="small" />
      <icons.CalendarIcon />
      <icons.CalendarIcon size="large" />
    </div>
  ),
};

/** Set the text colour, and the icon follows it. */
export const Colours: Story = {
  render: () => (
    <div className="icons__row">
      <span style={{ color: 'var(--color-text-muted)' }}>
        <icons.ClockIcon />
      </span>
      <span style={{ color: 'var(--color-action)' }}>
        <icons.BookmarkIcon />
      </span>
      <span style={{ color: 'var(--color-success)' }}>
        <icons.SuccessIcon />
      </span>
      <span style={{ color: 'var(--color-error)' }}>
        <icons.ErrorIcon />
      </span>
    </div>
  ),
};

/** Put an icon before a button’s text, or use an Icon button when the icon is clear without any. */
export const InButtons: Story = {
  name: 'In buttons',
  render: () => (
    <div className="icons__row">
      <Button>
        <icons.DownloadIcon />
        Download receipt
      </Button>
      <Button variant="secondary">
        <icons.EditIcon />
        Edit address
      </Button>
      <IconButton label="Delete" icon={<icons.DeleteIcon />} />
    </div>
  ),
};

/**
 * A label changes nothing on screen. It is for people using a screen reader, which skips icons
 * without one. Add it only when the icon says something that the text beside it doesn’t.
 */
export const WithLabel: Story = {
  name: 'With a label',
  render: () => (
    <Stack gap={8}>
      <Row gap={8}>
        <span>Salaries.pdf</span>
        <icons.LockIcon size="small" label="Private" />
      </Row>
      <p className="icons__note">A screen reader says “Salaries.pdf, Private”.</p>
    </Stack>
  ),
};
