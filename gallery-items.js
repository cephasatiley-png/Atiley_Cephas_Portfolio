/* =====================================================================
   GALLERY ITEMS  -  this is the only file you need to edit to change
   the "Work in pictures and video" section.

   HOW TO ADD A NEW PICTURE OR VIDEO (3 steps)
   1. Copy your file into the folder:  assets/gallery/
      (use simple names: no spaces, e.g. router-setup.jpg)
   2. Copy one of the blocks below, paste it before the last  ];
      and change the words inside the quotes.
   3. Save, then refresh the website.

   WHAT EACH LINE MEANS
   type     : "image" for a picture, "video" for a video
   category : "networking"  or  "hardware"  or  "uiux"
   file     : the exact file name inside assets/gallery/
   title    : the caption people see
   poster   : (videos only, optional) a picture shown before the video plays

   Keep the commas and quotes exactly as in the examples.
   ===================================================================== */

const GALLERY = [

  { type: "image", category: "networking", file: "networking-1.jpeg",
    title: "Mounting a wireless radio on a pole" },

  { type: "video", category: "networking", file: "networking-video-1.mp4",
    poster: "networking-video-1.jpg",
    title: "Network cabinet walkthrough" },

  { type: "video", category: "networking", file: "networking-video-2.mp4",
    poster: "networking-video-2.jpg",
    title: "Working on the tower" },

  // EXAMPLES: to use one, delete the two slashes (//) at the start of each line.
  //
  // { type: "image", category: "hardware", file: "laptop-repair.jpg",
  //   title: "Laptop repair" },
  //
  // { type: "image", category: "uiux", file: "fuel-app-screen.png",
  //   title: "Fuel Detection App screen" },

];
