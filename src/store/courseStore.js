import { create } from 'zustand'
import { courseService } from '../services/api/index.js'

// State global kelas (Zustand). Semua halaman baca data dari sini,
// jadi tidak perlu oper props berlapis-lapis.
export const useCourseStore = create((set, get) => ({
  courses: [],
  status: 'idle', // idle | loading | success | error
  error: null,
  saving: false,

  fetchCourses: async () => {
    set({ status: 'loading', error: null })
    try {
      const courses = await courseService.getCourses()
      // terbaru di depan
      set({ courses: courses.reverse(), status: 'success' })
    } catch (error) {
      set({ status: 'error', error: error.message })
    }
  },

  addCourse: async (course) => {
    set({ saving: true })
    try {
      const created = await courseService.createCourse(course)
      set({ courses: [created, ...get().courses] })
      return created
    } finally {
      set({ saving: false })
    }
  },

  updateCourse: async (course) => {
    set({ saving: true })
    try {
      const updated = await courseService.updateCourse(course)
      set({ courses: get().courses.map((item) => (item.id === updated.id ? updated : item)) })
      return updated
    } finally {
      set({ saving: false })
    }
  },

  deleteCourse: async (id) => {
    set({ saving: true })
    try {
      await courseService.deleteCourse(id)
      set({ courses: get().courses.filter((item) => item.id !== id) })
    } finally {
      set({ saving: false })
    }
  },
}))
