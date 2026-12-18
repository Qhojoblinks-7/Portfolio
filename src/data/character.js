import heroWaveImg from '../assets/character/scene-hero-wave.png';
import aboutPresentImg from '../assets/character/scene-about-present.png';
import projectsLookImg from '../assets/character/scene-projects-look.png';
import stackLeanImg from '../assets/character/scene-stack-lean.png';
import contactInviteImg from '../assets/character/scene-contact-invite.png';

export const CHARACTER_ASSETS = {
  heroWave: {
    scene: 'hero',
    src: heroWaveImg,
    fallbackSrc: '/assets/aistudio/Gemini_Generated_Image_7155015ae887b096_ecd851df.png',
    alt: '3D illustrated portrait of Immanuel Q. Eshun waving warmly in a cyan and patterned shirt',
  },
  aboutPresent: {
    scene: 'about',
    src: aboutPresentImg,
    fallbackSrc: '/assets/aistudio/Gemini_Generated_Image_7155015ae887b096__1__867f0b2e.png',
    alt: '3D illustrated portrait of Immanuel Q. Eshun gesturing warmly while explaining system architecture',
  },
  projectsLook: {
    scene: 'projects',
    src: projectsLookImg,
    fallbackSrc: '/assets/aistudio/Gemini_Generated_Image_a847eaef98ab0e61__1__3320804d.png',
    alt: '3D illustrated character of Immanuel Q. Eshun looking toward the featured engineering projects',
  },
  stackLean: {
    scene: 'stack',
    src: stackLeanImg,
    fallbackSrc: '/assets/aistudio/Gemini_Generated_Image_a847eaef98ab0e61_156e45f7.png',
    alt: '3D illustrated character of Immanuel Q. Eshun in an amber shirt leaning casually beside the tech stack',
  },
  contactInvite: {
    scene: 'contact',
    src: contactInviteImg,
    fallbackSrc: '/assets/aistudio/Gemini_Generated_Image_a847eaef98ab0e61__2__52841897.png',
    alt: '3D illustrated character of Immanuel Q. Eshun leaning forward with a welcoming smile above the contact card',
  },
};
