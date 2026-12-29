import { useState } from 'react'
import { Button } from '@/shared/ui/Button'
import styles from './ProfileButtons.module.css'
import iconInbox from '../../shared/image/Applications.svg'
import iconExchange from '../../shared/image/MessageText.svg'
import iconHeart from '../../shared/image/LikeWhite.svg'
import iconBulb from '../../shared/image/LightBulbMini.svg'
import iconUser from '../../shared/image/User.svg'

interface ProfileMenuProps {
  onRequestsClick?: () => void
  onExchangesClick?: () => void
  onFavoritesClick?: () => void
  onSkillsClick?: () => void
  onProfileClick?: () => void
}

export const ProfileButtons = ({
  onRequestsClick,
  onExchangesClick,
  onFavoritesClick,
  onSkillsClick,
  onProfileClick,
}: ProfileMenuProps) => {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleClick = (id: string, callback?: () => void) => {
    setSelectedId(id)
    callback?.()
  }

  return (
    <nav className={styles.menu}>
      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconInbox} alt="Envelope" />}
        className={
          selectedId === 'requests'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('requests', onRequestsClick)}
      >
        Requests
      </Button>

      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconExchange} alt="Message" />}
        className={
          selectedId === 'exchanges'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('exchanges', onExchangesClick)}
      >
        My exchanges
      </Button>

      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconHeart} alt="Heart" />}
        className={
          selectedId === 'favorites'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('favorites', onFavoritesClick)}
      >
        Favorites
      </Button>

      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconBulb} className={styles.image} alt="Light bulb" />}
        className={
          selectedId === 'skills'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('skills', onSkillsClick)}
      >
        My skills
      </Button>

      <Button
        variant="ghost"
        fullWidth
        icon={<img src={iconUser} alt="Profile" />}
        className={
          selectedId === 'profile'
            ? `${styles.menuItem} ${styles.menuItemActive}`
            : styles.menuItem
        }
        onClick={() => handleClick('profile', onProfileClick)}
      >
        Personal details
      </Button>
    </nav>
  )
}


