import Head from 'next/head'
import TaskChecklist from '../components/TaskChecklist'
import SnakeGame from '../components/SnakeGame'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 sm:px-6 lg:px-8">
      <Head>
        <title>Task Checklist + Snake Game</title>
      </Head>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-start">
        <TaskChecklist />
        <SnakeGame />
      </main>
    </div>
  )
}
