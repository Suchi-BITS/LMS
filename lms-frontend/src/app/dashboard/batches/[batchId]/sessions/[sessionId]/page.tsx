import PaidGuard from '@/app/dashboard/PaidGuard'
import SessionPlayer from './SessionPlayer'

export default async function Page({
  params,
}: {
  params: Promise<{ batchid: string; sessionid: string }>
}) {
  const { batchid, sessionid } = await params

  return (
    <PaidGuard>
      <SessionPlayer
        batchId={batchid}
        sessionId={sessionid}
      />
    </PaidGuard>
  )
}
