import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Bell,
  Bookmark,
  Calendar,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleCheck,
  CircleQuestionMark,
  Clock,
  Copy,
  CreditCard,
  Download,
  Ellipsis,
  ExternalLink,
  Eye,
  EyeOff,
  File,
  FileText,
  Folder,
  Gift,
  Heart,
  House,
  Image,
  Info,
  Link,
  Lock,
  LockOpen,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Minus,
  OctagonAlert,
  Package,
  Paperclip,
  Pencil,
  Phone,
  Plus,
  Printer,
  ReceiptText,
  RefreshCw,
  Save,
  Search,
  Settings,
  Share2,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  Tag,
  Trash2,
  TriangleAlert,
  Truck,
  Undo2,
  Upload,
  User,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import './shared.css';

export interface IconProps {
  /** Medium suits most places. Use small beside small text, and large where the icon stands alone. */
  size?: 'small' | 'medium' | 'large';
  /** Says what the icon means, for screen readers. Leave it out when text nearby already says it. */
  label?: string;
}

/**
 * Wraps a Lucide icon so that it uses our sizes. Icons take their colour from the text around them.
 * To add one, find it at https://lucide.dev/icons and give it a name that says what it is for.
 */
function createIcon(Drawing: LucideIcon) {
  return function Icon({ size = 'medium', label }: IconProps) {
    return (
      <Drawing
        className={size === 'medium' ? 'ds-icon' : `ds-icon ds-icon--${size}`}
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      />
    );
  };
}

/* Navigation */
export const CloseIcon = createIcon(X);
export const ChevronUpIcon = createIcon(ChevronUp);
export const ChevronDownIcon = createIcon(ChevronDown);
export const ChevronLeftIcon = createIcon(ChevronLeft);
export const ChevronRightIcon = createIcon(ChevronRight);
export const ArrowUpIcon = createIcon(ArrowUp);
export const ArrowDownIcon = createIcon(ArrowDown);
export const ArrowLeftIcon = createIcon(ArrowLeft);
export const ArrowRightIcon = createIcon(ArrowRight);
export const SortIcon = createIcon(ArrowUpDown);
export const MoreIcon = createIcon(Ellipsis);
export const MenuIcon = createIcon(Menu);
export const HomeIcon = createIcon(House);
export const ExternalLinkIcon = createIcon(ExternalLink);

/* Actions */
export const SearchIcon = createIcon(Search);
export const AddIcon = createIcon(Plus);
export const RemoveIcon = createIcon(Minus);
export const CheckIcon = createIcon(Check);
export const EditIcon = createIcon(Pencil);
export const DeleteIcon = createIcon(Trash2);
export const CopyIcon = createIcon(Copy);
export const SaveIcon = createIcon(Save);
export const UndoIcon = createIcon(Undo2);
export const RefreshIcon = createIcon(RefreshCw);
export const DownloadIcon = createIcon(Download);
export const UploadIcon = createIcon(Upload);
export const ShareIcon = createIcon(Share2);
export const PrintIcon = createIcon(Printer);
export const FilterIcon = createIcon(SlidersHorizontal);
export const SettingsIcon = createIcon(Settings);
export const ShowIcon = createIcon(Eye);
export const HideIcon = createIcon(EyeOff);
export const LogInIcon = createIcon(LogIn);
export const LogOutIcon = createIcon(LogOut);

/* Status */
export const InfoIcon = createIcon(Info);
export const SuccessIcon = createIcon(CircleCheck);
export const WarningIcon = createIcon(TriangleAlert);
export const ErrorIcon = createIcon(OctagonAlert);
export const HelpIcon = createIcon(CircleQuestionMark);
export const NotificationIcon = createIcon(Bell);
export const LockIcon = createIcon(Lock);
export const UnlockIcon = createIcon(LockOpen);
export const ClockIcon = createIcon(Clock);

/* People and contact */
export const UserIcon = createIcon(User);
export const UsersIcon = createIcon(Users);
export const MailIcon = createIcon(Mail);
export const PhoneIcon = createIcon(Phone);
export const MessageIcon = createIcon(MessageSquare);
export const CalendarIcon = createIcon(Calendar);
export const LocationIcon = createIcon(MapPin);

/* Files and media */
export const FileIcon = createIcon(File);
export const DocumentIcon = createIcon(FileText);
export const FolderIcon = createIcon(Folder);
export const ImageIcon = createIcon(Image);
export const AttachmentIcon = createIcon(Paperclip);
export const LinkIcon = createIcon(Link);
export const CameraIcon = createIcon(Camera);

/* Shopping */
export const CartIcon = createIcon(ShoppingCart);
export const PackageIcon = createIcon(Package);
export const DeliveryIcon = createIcon(Truck);
export const CardIcon = createIcon(CreditCard);
export const TagIcon = createIcon(Tag);
export const GiftIcon = createIcon(Gift);
export const ReceiptIcon = createIcon(ReceiptText);
export const HeartIcon = createIcon(Heart);
export const StarIcon = createIcon(Star);
export const BookmarkIcon = createIcon(Bookmark);
