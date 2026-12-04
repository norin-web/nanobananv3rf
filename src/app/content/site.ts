export const site={brand:'Nano Banana',email:null as string|null,appId:null as string|null,operator:null as string|null,year:2026};
export const nav=[['Home','/'],['App','/app'],['About','/about'],['Support','/support'],['Contact','/contact']] as const;
export const artwork=[
 {src:'art-sunset.webp',title:'Sunset Drive',alt:'A red sports car on a open road at sunset'},
 {src:'art-space.webp',title:'Lost in Space',alt:'An astronaut above the blue curve of a planet'},
 {src:'art-neon.webp',title:'Neon Visor',alt:'A futuristic portrait with a luminous neon visor'},
 {src:'art-fantasy.webp',title:'Arcane Knight',alt:'A fantasy warrior surrounded by violet energy'},
];
export const modes=[
 {id:'video',label:'Video',title:'Give your idea motion.',text:'Describe the scene you have in mind. Set the format, resolution, and duration before generating.',screen:'screen-video.webp',alt:'Nano Banana video creation screen with a prompt and video settings',features:['Write your prompt','Attach a reference image','Choose your video settings']},
 {id:'image',label:'Image',title:'Picture something different.',text:'Start with an idea and explore it as an image. Open the result to take a closer look or download it.',screen:'screen-image-result.webp',alt:'Nano Banana image result showing a queen beside a dragon',features:['Create with a prompt','Review the full result','Download your image']},
 {id:'history',label:'History',title:'Keep your ideas in view.',text:'Return to your creations in History. Browse images and video and open a result when you want to revisit it.',screen:'screen-history.webp',alt:'Nano Banana image history with named creations',features:['Browse your creations','Switch between images and video','Revisit a result']},
] as const;
export const faq=[
 {topic:'Creating',q:'Can I create both images and video?',a:'Yes. Choose Video or Image in the creation screen to work in that mode.'},
 {topic:'Creating',q:'Where do I enter my idea?',a:'Write your description in the prompt field on the creation screen. The video screen also has a control for attaching a reference image.'},
 {topic:'Video',q:'Can I change my video settings?',a:'The video creation screen includes controls for aspect ratio, resolution, and duration. Choose your settings before generating.'},
 {topic:'Results',q:'Where can I find my creations?',a:'Open History to browse your images and video. Select a creation to open its result.'},
 {topic:'Results',q:'How do I save a result?',a:'Open a result and use the Download button shown below the image or video.'},
 {topic:'Results',q:'Why can the result differ from my prompt?',a:'AI-generated content can vary and may not match every detail. Review each result before using it.'},
];
