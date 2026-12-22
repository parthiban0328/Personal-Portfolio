import { useSyncExternalStore } from 'react'
import { subscribe, getProjects } from '../lib/projectStore'

/** Returns the merged project list (projects.js + Admin Mode changes). */
export default function useProjects() {
  return useSyncExternalStore(subscribe, getProjects, getProjects)
}
