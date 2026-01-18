import AdminGuard from '@/app/admin/AdminGuard'

export default async function AdminBatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // ✅ THIS LINE WAS MISSING / WRONG
  const { id } = await params

  return (
    <AdminGuard>
      <div style={{ padding: 40 }}>
        <h1>Admin Batch Detail</h1>
        <p>Batch ID: {id}</p>
      </div>
    </AdminGuard>
  )
}
