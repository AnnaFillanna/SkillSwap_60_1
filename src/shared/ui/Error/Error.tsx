import { ROUTES } from '../../lib/constants';
import { Button } from '../Button';
import styles from './Error.module.css';

export interface ErrorProps {
  imageSrc: string;
  title: string;
  description: string;
}

export const Error = ({ imageSrc, title, description }: ErrorProps) => {

  const handleReportError = () => {
    console.log('Report an error: кнопка-заглушка');
  };

  return (
    <div className={styles.container}>
      <img src={imageSrc} alt={title} className={styles.image} />

      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={handleReportError} fullWidth>
          Report an error
        </Button>
        <Button variant="primary" to={ROUTES.HOME} fullWidth>
          Back to home
        </Button>
      </div>
    </div>
  )
};
