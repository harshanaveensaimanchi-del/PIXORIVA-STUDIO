export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Markdown or HTML string
  coverImage: string;
  author: {
    name: string;
    avatar?: string;
  };
  date: string;
  readTime: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "capturing-the-perfect-sunset",
    title: "Capturing the Perfect Sunset: A Guide for Beginners",
    excerpt: "Learn the essential techniques and camera settings for capturing breathtaking sunset photos that stand out.",
    content: `
      <p>Sunsets are one of the most photographed subjects in the world, yet they remain one of the most challenging to capture perfectly. The dynamic range of light, rapid changes in color, and fleeting moments require both technical skill and creative vision.</p>
      
      <h2>1. Arrive Early and Stay Late</h2>
      <p>The best light often happens before the sun actually sets and continues for up to an hour after it has dipped below the horizon. This period, known as the "golden hour" and "blue hour", offers a spectrum of colors that you won't want to miss.</p>
      
      <h2>2. Use a Tripod</h2>
      <p>As the light fades, your camera will need a longer exposure time to capture enough light. A tripod is essential to keep your camera steady and avoid blurry images.</p>
      
      <h2>3. Experiment with White Balance</h2>
      <p>Don't leave your white balance on Auto. Try setting it to 'Cloudy' or 'Shade' to warm up the tones and emphasize the golden and red hues of the sunset.</p>
      
      <blockquote>
        "Photography is the story I fail to put into words." — Destin Sparks
      </blockquote>
      
      <h2>Conclusion</h2>
      <p>With these tips in mind, you're ready to head out and capture the magic of the golden hour. Remember, the key is patience and experimentation. Happy shooting!</p>
    `,
    coverImage: "https://images.unsplash.com/photo-1470071131384-001b85755536?q=80&w=2000&auto=format&fit=crop",
    author: {
      name: "Alex Rivera",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop",
    },
    date: "2024-03-15",
    readTime: "5 min read",
    category: "Photography Tips",
  },
  {
    id: "the-art-of-color-grading",
    title: "The Art of Color Grading in Modern Cinema",
    excerpt: "Discover how color grading shapes the mood and narrative of your favorite films, and how you can apply these techniques.",
    content: `
      <p>Color grading is the process of altering and enhancing the color of a motion picture, video image, or still image electronically, photo-chemically or digitally. It is a vital step in the post-production process that goes beyond simple color correction.</p>
      
      <h2>Setting the Mood</h2>
      <p>Color is one of the most powerful tools a filmmaker has to evoke emotion. Warm tones can create a sense of nostalgia or romance, while cool tones might convey isolation or tension.</p>
      
      <h2>The Process</h2>
      <p>The grading process usually starts with balancing the footage (color correction) to ensure all shots match. Once balanced, the creative grading begins, where a specific "look" is applied to support the story.</p>
    `,
    coverImage: "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2000&auto=format&fit=crop",
    author: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&auto=format&fit=crop",
    },
    date: "2024-03-10",
    readTime: "7 min read",
    category: "Video Editing",
  },
  {
    id: "behind-the-scenes-fashion-shoot",
    title: "Behind the Scenes: Summer Fashion Editorial",
    excerpt: "Take an exclusive look behind the scenes of our recent summer fashion editorial shoot in the studio.",
    content: `
      <p>Ever wondered what goes into a professional fashion shoot? Today we're pulling back the curtain on our latest summer editorial.</p>
      
      <h2>The Concept</h2>
      <p>Our vision was to capture the vibrant, carefree essence of summer using bold colors and dynamic lighting setups right here in the studio.</p>
      
      <h2>The Lighting Setup</h2>
      <p>We used a complex setup involving a large softbox for our key light, complemented by colorful gels on rim lights to create separation and visual interest.</p>
    `,
    coverImage: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
    author: {
      name: "Marcus Johnson",
    },
    date: "2024-02-28",
    readTime: "4 min read",
    category: "Behind the Scenes",
  },
  {
    id: "essential-gear-for-travel",
    title: "Essential Gear for Travel Videography",
    excerpt: "Our curated list of the absolute must-have gear for capturing stunning video while on the move.",
    content: `
      <p>Traveling light while still being able to capture cinematic footage is an art form in itself. Here is the gear we never travel without.</p>
      
      <h2>Cameras</h2>
      <p>A compact mirrorless camera with good in-body image stabilization (IBIS) is crucial for handheld shots on the go.</p>
      
      <h2>Lenses</h2>
      <p>A versatile zoom lens, like a 24-70mm, is often all you need for 90% of your shots, saving weight and space.</p>
    `,
    coverImage: "https://images.unsplash.com/photo-1516961642265-531546e84af2?q=80&w=2000&auto=format&fit=crop",
    author: {
      name: "Elena Rodriguez",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop",
    },
    date: "2024-02-15",
    readTime: "6 min read",
    category: "Gear Reviews",
  },
];
