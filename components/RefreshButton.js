import { useRouter } from 'next/router'

const RefreshButton = () => {
  const router = useRouter()

  const handleRefresh = () => {
    router.replace(router.asPath)
  }

  return (
    <button className="refresh-button" onClick={handleRefresh}>
      Refresh
    </button>
  )
}

export default RefreshButton
