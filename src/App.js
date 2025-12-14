import ImageBackground from './components/VideoBackground.js'
import MainContent from './components/MainContent.js'

export default {
  name: 'App',
  components: {
    ImageBackground,
    MainContent
  },
  template: `
    <div>
      <ImageBackground />
      <MainContent />
    </div>
  `
}
