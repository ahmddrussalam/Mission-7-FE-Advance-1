import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useCourseStore } from '../store/courseStore.js'

// Custom hook: ambil data kelas dari API sekali saja,
// lalu kembalikan data + aksi CRUD untuk dipakai komponen.
export default function useCourses() {
  const state = useCourseStore(
    useShallow((store) => ({
      courses: store.courses,
      status: store.status,
      error: store.error,
      saving: store.saving,
      fetchCourses: store.fetchCourses,
      addCourse: store.addCourse,
      updateCourse: store.updateCourse,
      deleteCourse: store.deleteCourse,
    })),
  )

  const { status, fetchCourses } = state
  useEffect(() => {
    if (status === 'idle') fetchCourses()
  }, [status, fetchCourses])

  return {
    ...state,
    isLoading: status === 'idle' || status === 'loading',
    findCourse: (id) => state.courses.find((course) => String(course.id) === String(id)),
  }
}
