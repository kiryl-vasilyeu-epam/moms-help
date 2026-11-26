import { useTranslation } from 'react-i18next';
import {
  FileUploadButton,
  ProcessControls,
  usePageSwitcherNavigation,
} from '@components';
import { useStyles } from '@hooks';
import { stylesheet } from './UploadSection.styles';
import type { UploadSectionProps } from './UploadSection.types';

export const UploadSection = ({
  fileUpload1C,
  fileUploadMy,
  isProcessDisabled,
  handleProcess,
  handleClear,
}: UploadSectionProps) => {
  const { t } = useTranslation();
  const { goToNextPage } = usePageSwitcherNavigation();
  const styles = useStyles(stylesheet);

  return (
    <div css={styles.container}>
      <div css={styles.content}>
        <div css={styles.uploadSection}>
          <FileUploadButton
            label={t('stockMatcher.files.file1CLabel')}
            fileName={fileUpload1C.fileName}
            onFileSelect={fileUpload1C.handleFileChange}
            isFileReady={fileUpload1C.isReady}
          />
          <FileUploadButton
            label={t('stockMatcher.files.fileMyLabel')}
            fileName={fileUploadMy.fileName}
            onFileSelect={fileUploadMy.handleFileChange}
            isFileReady={fileUploadMy.isReady}
          />
        </div>
        <ProcessControls
          isProcessDisabled={isProcessDisabled}
          handleProcess={handleProcess}
          handleClear={handleClear}
          handleSettings={goToNextPage}
          plural
        />
      </div>
    </div>
  );
};
