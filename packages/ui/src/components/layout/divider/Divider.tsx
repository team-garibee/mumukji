import { Box } from '../../primitive/box/Box';
import styles from './Divider.module.scss';

/** 화면의 주요 영역 구분할 때 활용합니다. */
export const Divider = () => {
  return <Box className={styles.Divider} role='separator' />;
};
