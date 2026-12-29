import { ModalNotification } from '@/shared/ui/ModalNotification';

interface NotificationUIProps {
  messages: string[]
}

export function NotificationUI({ messages }: NotificationUIProps) {
  return (
    <>
      {messages.map((message, index) => (
        <ModalNotification
          key={index}
          title={`You requested an exchange with ${message}`}
          subtitle="You requested an exchange with"
          date="yesterday"
          hasButton={false}
        />
      ))}
    </>
  )
}