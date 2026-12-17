import './App.css';
import AI_courses from './components/AI_courses';
import CourseCarousel from './components/CourseCorousel';
import Footer from './components/Footer';
import HeroPageCorousel from './components/HeroPageCorousel';
import TrendingCarousel from './components/TrendingCourse';
import RecommendedTopics from './components/RecommendedTopics';
import Header from './components/Header';

function App() {
  return (
    <>
       <Header/>
    <div className='App'>
      <HeroPageCorousel/>
      <AI_courses/>
      <CourseCarousel/>
      <TrendingCarousel/>
      <RecommendedTopics/> 
      <Footer/>
    </div>
    </>
  );
}

export default App;
