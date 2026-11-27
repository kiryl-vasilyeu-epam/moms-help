import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import TouchAppIcon from '@mui/icons-material/TouchApp';
import ErrorIcon from '@mui/icons-material/Error';
import LayersIcon from '@mui/icons-material/Layers';
import type { MatchType } from '../../StockMatcher.types';

export const STATUS_ICONS: Record<MatchType, typeof CheckCircleIcon> = {
  exact: CheckCircleIcon,
  fuzzy: ReportProblemIcon,
  manual: TouchAppIcon,
  none: ErrorIcon,
};

export const ConfirmIcon = CheckCircleIcon;
export const NeedsCheckIcon = ReportProblemIcon;
export const VariantsIcon = LayersIcon;
