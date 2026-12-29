// The layers of the app illustration, top to bottom. Used by the hero and the Process section.
export const layers = [
  {
    title: 'Interface',
    detail: 'React Native, React, TypeScript',
    explanation:
      'This is the part people see and touch. I build complete interfaces from reusable components, so an improvement made once carries across every screen that uses it.',
    points: ['Reusable UI components', 'Android, iOS and web', 'Smooth lists and rendering'],
  },
  {
    title: 'State & data',
    detail: 'Redux Toolkit, Saga, REST APIs',
    explanation:
      'Screens need live data. I connect them to REST APIs, keep shared state in Redux Toolkit, Redux Saga or Context, and set up deep links that open the right screen directly.',
    points: [
      'REST APIs with Axios and Fetch',
      'Redux Toolkit, Saga and Context',
      'Navigation and deep linking',
    ],
  },
  {
    title: 'Native modules',
    detail: 'Camera, Maps, push, file system',
    explanation:
      'Some features need the phone itself. I integrate native modules for maps, camera, gallery, files and push notifications, and use patch-package when a library needs changes to fit.',
    points: ['Google Maps, camera and gallery', 'Push notifications', 'Customized native packages'],
  },
  {
    title: 'Release',
    detail: 'Google Play and App Store',
    explanation:
      'An app only counts once people can install it. I manage the Android and iOS builds and the store releases, then use Crashlytics and Analytics to investigate and resolve production issues.',
    points: [
      'Android Studio, Xcode and Gradle',
      'Google Play and App Store releases',
      'Crash investigation and fixes',
    ],
  },
]
