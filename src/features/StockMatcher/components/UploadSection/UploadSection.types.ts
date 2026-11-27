import type { StockMatcherData } from '../../StockMatcher.types';

export type UploadSectionProps = Pick<
  StockMatcherData,
  | 'fileUpload1C'
  | 'fileUploadFusion'
  | 'isProcessDisabled'
  | 'handleProcess'
  | 'handleClear'
>;
