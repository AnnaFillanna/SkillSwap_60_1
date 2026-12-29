import { Button } from '@/shared/ui/Button'
import styles from './ModalInteractions.module.css'
import icon from '../../shared/image/Logout.svg';



interface ModalInteractionsProps {
  onProfileClick?: () => void
  onLogout?: () => void
}

export const ModalInteractions = ({ onProfileClick, onLogout }:ModalInteractionsProps) => {
    return (
        <div className={styles.menu}>
          <Button
            variant="ghost"
            fullWidth
            className={styles.menuItem}
            onClick={onProfileClick}
          >
            My profile
          </Button>

          <Button
            variant="ghost"
            fullWidth
            icon={<img src={icon} alt="Log out" />}
            iconPosition="right"
            className={styles.menuItem}
            onClick={onLogout}
          >
            Log out
          </Button>
        </div>
    )
}

