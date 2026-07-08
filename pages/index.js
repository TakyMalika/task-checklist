import Head from 'next/head'
import TaskChecklist from '../components/TaskChecklist'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <Head>
        <title>Task Checklist</title>
      </Head>
      <TaskChecklist />
    </div>
  )
}
