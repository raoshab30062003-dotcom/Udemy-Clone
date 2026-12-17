import React from 'react'
import CourseSection from './CourseSection'
import FeaturedCarousel from './Featured_corousel'
import PopularTopics from './PopularTopics'
import PopularInstructors from './PopularInstructors'
import DevelopmentCoursesPage from './DevelopmentCoursesPage'

export default function Development() {
  return (
    <div>
      <CourseSection/>
      <FeaturedCarousel/>
      <PopularTopics/>
      <PopularInstructors/>
      <DevelopmentCoursesPage/>
    </div>
  )
}
