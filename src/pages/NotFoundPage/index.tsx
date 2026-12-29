import { HeaderFooter, type HeaderFooterProps } from '@/wigets/HeaderFooter';
import { Error } from '@/shared/ui/Error';
import error404Img from '@/shared/image/Error404.svg';
import error500Img from '@/shared/image/Error500.svg';

export type ErrorCode = 404 | 500;

export interface NotFoundPageProps extends Omit<HeaderFooterProps, 'children'> {
  code?: ErrorCode;
}

const ERROR_CONFIG: Record<
  ErrorCode,
  {
    imageSrc: string;
    title: string;
    description: string;
  }
> = {
  404: {
    imageSrc: error404Img,
    title: 'Page not found',
    description:
      'This page is unavailable. Return to the home page or try again later',
  },
  500: {
    imageSrc: error500Img,
    title: 'Something went wrong',
    description: 'Try again later or return to the home page',
  },
};

export default function NotFoundPage({
  code = 404,
  isAuth,
  userName,
  userAvatar,
  favoritesUrl,
}: NotFoundPageProps) {
  const { imageSrc, title, description } = ERROR_CONFIG[code];

  return (
    <HeaderFooter
      isAuth={isAuth}
      userName={userName}
      userAvatar={userAvatar}
      favoritesUrl={favoritesUrl}
    >
      <Error imageSrc={imageSrc} title={title} description={description} />
    </HeaderFooter>
  );
}