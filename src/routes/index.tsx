import { createFileRoute } from '@tanstack/react-router'
import { StatusMessage } from '../components/StatusMessage'

export const Route = createFileRoute('/')({
  component: StatusMessage,
})
